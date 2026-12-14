#!/usr/bin/env python3
"""
Read-only diagnostic verification script for https://convictsaranow.com/.

Performs strictly passive HTTP GET requests against public endpoints, public
HTML pages, and public static Next.js client chunks—mirroring what any standard
web browser loads on page visit. Submits no forms and probes no private routes.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

BASE_URL = "https://convictsaranow.com"
USER_AGENT = "convictsaranow-diagnostics/1.0 (+https://github.com/hubert17/convictsaranow-diagnostics)"
TIMEOUT_SECONDS = 15

REGIONAL_BLOCK_RE = re.compile(
    r"\{\s*"
    r"LUZON:\s*\{\s*total:\s*(0x[0-9a-fA-F]+|\d+)\s*,\s*confirmed:\s*(0x[0-9a-fA-F]+|\d+)\s*\}\s*,\s*"
    r"VISAYAS:\s*\{\s*total:\s*(0x[0-9a-fA-F]+|\d+)\s*,\s*confirmed:\s*(0x[0-9a-fA-F]+|\d+)\s*\}\s*,\s*"
    r"MINDANAO:\s*\{\s*total:\s*(0x[0-9a-fA-F]+|\d+)\s*,\s*confirmed:\s*(0x[0-9a-fA-F]+|\d+)\s*\}\s*,\s*"
    r"OVERSEAS:\s*\{\s*total:\s*(0x[0-9a-fA-F]+|\d+)\s*,\s*confirmed:\s*(0x[0-9a-fA-F]+|\d+)\s*\}\s*"
    r"\}"
)

LABEL_BLOCK_RE = re.compile(
    r'en:\s*\{[^{}]*?combined:\s*"([^"]+)"[^{}]*?\}\s*,\s*'
    r'tl:\s*\{[^{}]*?tally:\s*"([^"]+)"\s*,\s*combined:\s*"([^"]+)"'
)

CHUNK_PATH_RE = re.compile(r"/_next/static/immutable/chunks/[A-Za-z0-9._-]+\.js")
SSR_INITIAL_TOTAL_RE = re.compile(r'\\?"initialTotal\\?":\s*(\d+)')


def parse_js_int(raw: str) -> int:
    """Parse a JavaScript decimal or hexadecimal integer literal."""
    return int(raw, 16) if raw.lower().startswith("0x") else int(raw, 10)


def fetch_url(url: str) -> dict[str, Any]:
    """Perform a read-only HTTP GET request and return status, headers, and bytes."""
    req = urllib.request.Request(
        url,
        method="GET",
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json, text/html, application/javascript, */*",
            "Cache-Control": "no-cache",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as resp:
            body = resp.read()
            return {
                "ok": True,
                "status": resp.status,
                "url": resp.geturl(),
                "headers": dict(resp.headers.items()),
                "body": body,
                "sha256": hashlib.sha256(body).hexdigest(),
                "error": None,
            }
    except urllib.error.HTTPError as exc:
        body = exc.read() if exc.fp else b""
        return {
            "ok": False,
            "status": exc.code,
            "url": url,
            "headers": dict(exc.headers.items()) if exc.headers else {},
            "body": body,
            "sha256": hashlib.sha256(body).hexdigest() if body else None,
            "error": f"HTTP {exc.code}: {exc.reason}",
        }
    except Exception as exc:  # noqa: BLE001
        return {
            "ok": False,
            "status": None,
            "url": url,
            "headers": {},
            "body": b"",
            "sha256": None,
            "error": str(exc),
        }


def fetch_json_endpoint(path: str) -> tuple[dict[str, Any] | None, dict[str, Any]]:
    """Fetch and decode a public JSON GET endpoint."""
    res = fetch_url(f"{BASE_URL}{path}")
    if not res["ok"]:
        return None, res
    try:
        parsed = json.loads(res["body"].decode("utf-8"))
        return parsed, res
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        res["ok"] = False
        res["error"] = f"Invalid JSON: {exc}"
        return None, res


def extract_visible_text(raw_html: str) -> str:
    """Strip scripts/styles/tags from HTML for simple keyword checks."""
    cleaned = re.sub(r"<(script|style)\b[^>]*>.*?</\1>", " ", raw_html, flags=re.S | re.I)
    cleaned = re.sub(r"<[^>]+>", " ", cleaned)
    cleaned = html.unescape(cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def discover_chunk_paths(home_html: str) -> list[str]:
    """Return sorted unique Next.js static JS chunk paths found in homepage HTML."""
    return sorted(set(CHUNK_PATH_RE.findall(home_html)))


def parse_regional_constants(js_text: str) -> dict[str, dict[str, Any]] | None:
    """Extract hardcoded regional total/confirmed constants if present in a JS chunk."""
    match = REGIONAL_BLOCK_RE.search(js_text)
    if not match:
        return None
    regions = ["LUZON", "VISAYAS", "MINDANAO", "OVERSEAS"]
    parsed: dict[str, dict[str, Any]] = {}
    for idx, region in enumerate(regions):
        raw_total = match.group(idx * 2 + 1)
        raw_confirmed = match.group(idx * 2 + 2)
        total_val = parse_js_int(raw_total)
        confirmed_val = parse_js_int(raw_confirmed)
        parsed[region] = {
            "rawTotal": raw_total,
            "total": total_val,
            "rawConfirmed": raw_confirmed,
            "confirmed": confirmed_val,
            "offset": total_val - confirmed_val,
        }
    return parsed


def parse_label_mismatch(js_text: str) -> dict[str, str] | None:
    """Extract English vs. Tagalog counter labels from the homepage JS chunk."""
    match = LABEL_BLOCK_RE.search(js_text)
    if match:
        return {
            "en_combined": match.group(1),
            "tl_tally": match.group(2),
            "tl_combined": match.group(3),
        }
    fallback: dict[str, str] = {}
    for key, marker in [
        ("en_verified", "Total Verified Signatures"),
        ("tl_manual", "Manu-manong bilang na iniulat ng tagapag-organisa"),
        ("tl_combined", "Tala ng tagapag-organisa + mga nagpatala online"),
    ]:
        if marker in js_text:
            fallback[key] = marker
    return fallback or None


def run_diagnostics(save_dir: Path | None = None) -> dict[str, Any]:
    """Execute all read-only checks and assemble a structured report."""
    captured_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    stats_data, stats_meta = fetch_json_endpoint("/api/public/stats")
    reported_data, reported_meta = fetch_json_endpoint("/api/public/reported-signup-total")
    settings_data, settings_meta = fetch_json_endpoint("/api/public/settings")
    content_data, content_meta = fetch_json_endpoint("/api/public/content")
    home_res = fetch_url(f"{BASE_URL}/")
    terms_res = fetch_url(f"{BASE_URL}/terms")

    home_html = home_res["body"].decode("utf-8", errors="replace") if home_res["body"] else ""
    ssr_match = SSR_INITIAL_TOTAL_RE.search(home_html)
    ssr_initial_total = int(ssr_match.group(1)) if ssr_match else None

    chunk_paths = discover_chunk_paths(home_html)
    # Prioritize smaller app chunks first; avoid downloading huge vendor-only chunks unless needed,
    # while still hashing all discovered chunks when saving evidence or scanning for app modules.
    chunk_records: list[dict[str, Any]] = []
    regional_constants: dict[str, dict[str, Any]] | None = None
    regional_chunk: str | None = None
    label_mismatch: dict[str, str] | None = None
    label_chunk: str | None = None

    for path in chunk_paths:
        res = fetch_url(f"{BASE_URL}{path}")
        record = {
            "path": path,
            "url": f"{BASE_URL}{path}",
            "status": res["status"],
            "bytes": len(res["body"]),
            "sha256": res["sha256"],
            "error": res["error"],
        }
        chunk_records.append(record)
        if res["ok"]:
            js_text = res["body"].decode("utf-8", errors="replace")
            if regional_constants is None:
                found_reg = parse_regional_constants(js_text)
                if found_reg is not None:
                    regional_constants = found_reg
                    regional_chunk = path
            if label_mismatch is None and (
                "Total Verified Signatures" in js_text or "Tala ng tagapag-organisa" in js_text
            ):
                found_lbl = parse_label_mismatch(js_text)
                if found_lbl is not None:
                    label_mismatch = found_lbl
                    label_chunk = path

    # Arithmetic checks
    live_counts: dict[str, int] = {}
    stats_sum: int | None = None
    if isinstance(stats_data, dict) and isinstance(stats_data.get("counts"), dict):
        live_counts = {
            str(k): int(v) for k, v in stats_data["counts"].items() if isinstance(v, (int, float))
        }
        stats_sum = sum(live_counts.values())

    reported_total: int | None = None
    if isinstance(reported_data, dict) and isinstance(reported_data.get("total"), (int, float)):
        reported_total = int(reported_data["total"])

    baseline_diff = (
        reported_total - stats_sum
        if (reported_total is not None and stats_sum is not None)
        else None
    )
    online_share_pct = (
        round((stats_sum / reported_total) * 100, 6)
        if (reported_total and stats_sum is not None)
        else None
    )

    regional_calc: dict[str, Any] | None = None
    if regional_constants is not None:
        hardcoded_total_sum = sum(v["total"] for v in regional_constants.values())
        hardcoded_confirmed_sum = sum(v["confirmed"] for v in regional_constants.values())
        hardcoded_offset_sum = sum(v["offset"] for v in regional_constants.values())

        displayed_regions: dict[str, dict[str, int]] = {}
        for region, info in regional_constants.items():
            live_val = live_counts.get(region, info["confirmed"])
            displayed_val = info["total"] + live_val - info["confirmed"]
            displayed_regions[region] = {
                "hardcoded_total": info["total"],
                "hardcoded_confirmed_snapshot": info["confirmed"],
                "hardcoded_offset": info["offset"],
                "live_confirmed": live_val,
                "displayed_regional_value": displayed_val,
            }

        displayed_regional_sum = sum(
            v["displayed_regional_value"] for v in displayed_regions.values()
        )
        headline_vs_regional_gap = (
            reported_total - displayed_regional_sum if reported_total is not None else None
        )
        regional_calc = {
            "sourceChunk": regional_chunk,
            "hardcodedTotalSum": hardcoded_total_sum,
            "hardcodedConfirmedSnapshotSum": hardcoded_confirmed_sum,
            "hardcodedOffsetSum": hardcoded_offset_sum,
            "displayedRegionalSum": displayed_regional_sum,
            "headlineMinusRegionalGap": headline_vs_regional_gap,
            "regions": displayed_regions,
        }

    # /terms draft contradiction check
    terms_text = (
        extract_visible_text(terms_res["body"].decode("utf-8", errors="replace"))
        if terms_res["ok"]
        else ""
    )
    draft_phrases = [
        "petition is currently closed",
        "draft does not authorize signature collection",
        "remains in draft",
        "Draft terms awaiting organizer and legal review",
    ]
    matched_draft_phrases = [p for p in draft_phrases if p.lower() in terms_text.lower()]

    report: dict[str, Any] = {
        "capturedAtUtc": captured_at,
        "target": BASE_URL,
        "methodology": "Passive read-only HTTP GET checks on public endpoints, pages, and static JS chunks.",
        "endpoints": {
            "/api/public/stats": {
                "status": stats_meta["status"],
                "ok": stats_meta["ok"],
                "error": stats_meta["error"],
                "data": stats_data,
            },
            "/api/public/reported-signup-total": {
                "status": reported_meta["status"],
                "ok": reported_meta["ok"],
                "error": reported_meta["error"],
                "data": reported_data,
            },
            "/api/public/settings": {
                "status": settings_meta["status"],
                "ok": settings_meta["ok"],
                "error": settings_meta["error"],
                "data": settings_data,
            },
            "/api/public/content": {
                "status": content_meta["status"],
                "ok": content_meta["ok"],
                "error": content_meta["error"],
                "data": content_data,
            },
            "/": {
                "status": home_res["status"],
                "ok": home_res["ok"],
                "error": home_res["error"],
                "ssrInitialTotal": ssr_initial_total,
            },
            "/terms": {
                "status": terms_res["status"],
                "ok": terms_res["ok"],
                "error": terms_res["error"],
                "matchedDraftPhrases": matched_draft_phrases,
            },
        },
        "analysis": {
            "reportedSignupTotal": reported_total,
            "liveConfirmedOnlineSum": stats_sum,
            "liveConfirmedByRegion": live_counts,
            "statsUpdatedAt": stats_data.get("updatedAt") if isinstance(stats_data, dict) else None,
            "impliedStaticBaseline": baseline_diff,
            "onlineSharePercent": online_share_pct,
            "regionalConstantsAnalysis": regional_calc,
            "labelMismatch": {
                "sourceChunk": label_chunk,
                "labels": label_mismatch,
            },
            "governanceContradiction": {
                "settingsStatus": settings_data.get("status") if isinstance(settings_data, dict) else None,
                "launchReady": settings_data.get("launchReady") if isinstance(settings_data, dict) else None,
                "signingConfigured": settings_data.get("signingConfigured") if isinstance(settings_data, dict) else None,
                "consentVersion": settings_data.get("consentVersion") if isinstance(settings_data, dict) else None,
                "termsDraftPhrasesFound": matched_draft_phrases,
            },
        },
        "chunks": chunk_records,
    }

    if save_dir is not None:
        save_dir.mkdir(parents=True, exist_ok=True)
        raw_saves = [
            ("api-stats.json", stats_meta),
            ("api-reported-signup-total.json", reported_meta),
            ("api-settings.json", settings_meta),
            ("api-content.json", content_meta),
        ]
        for filename, meta in raw_saves:
            if meta["ok"] and meta["body"]:
                (save_dir / filename).write_bytes(meta["body"])

        (save_dir / "verification-output.json").write_text(
            json.dumps(report, indent=2) + "\n", encoding="utf-8"
        )

        hash_lines = [
            f"# Next.js static chunk hashes captured {captured_at}",
            *[
                f"{c['sha256'] or 'ERROR'}  {c['path']}  ({c['bytes']} bytes, HTTP {c['status']})"
                for c in chunk_records
            ],
        ]
        (save_dir / "chunk-hashes.txt").write_text(
            "\n".join(hash_lines) + "\n", encoding="utf-8"
        )

    return report


def fmt_int(value: int | None) -> str:
    return f"{value:,}" if value is not None else "unavailable"


def print_human_report(report: dict[str, Any]) -> None:
    analysis = report["analysis"]
    endpoints = report["endpoints"]

    print(f"Convict Sara Now — Read-Only Technical Verification ({report['capturedAtUtc']})")
    print("=" * 72)

    print("\n[1] Headline Counter vs. Live Confirmed Database Records")
    print(f"  /api/public/reported-signup-total : {fmt_int(analysis['reportedSignupTotal'])}")
    print(f"  /api/public/stats (live DB sum)   : {fmt_int(analysis['liveConfirmedOnlineSum'])}")
    if analysis["statsUpdatedAt"]:
        print(f"  /api/public/stats updatedAt       : {analysis['statsUpdatedAt']}")
    print(f"  Implied non-online / baseline     : {fmt_int(analysis['impliedStaticBaseline'])}")
    if analysis["onlineSharePercent"] is not None:
        print(f"  Online share of displayed total   : {analysis['onlineSharePercent']:.4f}%")
    if endpoints["/"]["ssrInitialTotal"] is not None:
        print(f"  SSR initialTotal in HTML          : {fmt_int(endpoints['/']['ssrInitialTotal'])}")

    print("\n[2] Hardcoded Client-Side Regional Constants Check")
    reg = analysis["regionalConstantsAnalysis"]
    if reg is None:
        print("  Hardcoded LUZON/VISAYAS/MINDANAO/OVERSEAS offset block not found in live chunks.")
    else:
        print(f"  Source chunk                      : {reg['sourceChunk']}")
        print(f"  Hardcoded offset sum              : {fmt_int(reg['hardcodedOffsetSum'])}")
        print(f"  Displayed regional sum            : {fmt_int(reg['displayedRegionalSum'])}")
        print(
            f"  Headline minus regional sum gap   : {fmt_int(reg['headlineMinusRegionalGap'])}"
        )
        print("  Region breakdown:")
        for rname, rinfo in reg["regions"].items():
            print(
                f"    - {rname:<8}: offset {rinfo['hardcoded_offset']:>10,} "
                f"+ live {rinfo['live_confirmed']:>5,} = {rinfo['displayed_regional_value']:>10,}"
            )

    print("\n[3] EN vs. TL Label Mismatch Check")
    lbl = analysis["labelMismatch"]
    if lbl["labels"]:
        print(f"  Source chunk                      : {lbl['sourceChunk']}")
        for k, v in lbl["labels"].items():
            print(f"    {k:<14}: {v}")
    else:
        print("  Expected EN/TL label strings not detected in live chunks.")

    print("\n[4] Campaign Status (/api/public/settings) vs. /terms")
    gov = analysis["governanceContradiction"]
    print(
        f"  /api/public/settings              : status={gov['settingsStatus']}, "
        f"launchReady={gov['launchReady']}, signingConfigured={gov['signingConfigured']}, "
        f"consentVersion={gov['consentVersion']}"
    )
    print(f"  /terms HTTP status                : {endpoints['/terms']['status']}")
    if gov["termsDraftPhrasesFound"]:
        print("  /terms draft wording present      :")
        for phrase in gov["termsDraftPhrasesFound"]:
            print(f'    - "{phrase}"')
    else:
        print("  /terms draft wording              : none matched")

    print(f"\n[5] Discovered Static JS Chunks ({len(report['chunks'])})")
    for c in report["chunks"]:
        short_hash = c["sha256"][:12] if c["sha256"] else "ERR"
        print(f"  HTTP {c['status']}  {c['bytes']:>7} B  sha256:{short_hash}..  {c['path']}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Read-only technical verifier for https://convictsaranow.com/"
    )
    parser.add_argument(
        "--json",
        action="store_true",
        help="Output full structured verification report as JSON.",
    )
    parser.add_argument(
        "--save",
        type=Path,
        default=None,
        help="Directory to save raw public API JSONs, chunk hashes, and verification-output.json.",
    )
    args = parser.parse_args()

    report = run_diagnostics(save_dir=args.save)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print_human_report(report)

    core_ok = (
        report["endpoints"]["/api/public/stats"]["ok"]
        and report["endpoints"]["/api/public/reported-signup-total"]["ok"]
    )
    return 0 if core_ok else 1


if __name__ == "__main__":
    sys.exit(main())
