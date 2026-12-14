#!/usr/bin/env python3
"""
Read-only diagnostic verification script for https://impeachsaraduterte.com/.

Performs strictly passive HTTP GET checks against public RDAP registration
data and the public homepage (which may present a Cloudflare anti-bot challenge),
plus optional offline analysis of a user-captured browser HAR file. Submits no
forms, bypasses no challenges, and strips all cookies/session headers when
saving sanitized artifacts.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

TARGET_DOMAIN = "impeachsaraduterte.com"
BASE_URL = f"https://{TARGET_DOMAIN}"
RDAP_URL = f"https://rdap.godaddy.com/v1/domain/{TARGET_DOMAIN}"
USER_AGENT = "convictsaranow-diagnostics/1.0 (+https://github.com/hubert17/convictsaranow-diagnostics)"
TIMEOUT_SECONDS = 15

# Official reference data:
# - PSA 2024 Census of Population (POPCEN), Proclamation No. 973
# - COMELEC May 12, 2025 National & Local Elections Registered Voters
DEMOGRAPHIC_BENCHMARKS: dict[str, dict[str, int | str]] = {
    "Total Philippines": {
        "provinceKey": "__TOTAL__",
        "registeredVoters2025": 68_431_965,
        "population2024": 112_729_484,
    },
    "Cavite": {
        "provinceKey": "Cavite",
        "registeredVoters2025": 2_447_362,
        "population2024": 4_573_884,
    },
    "Batanes": {
        "provinceKey": "Batanes",
        "registeredVoters2025": 13_655,
        "population2024": 18_937,
    },
    "Metro Manila": {
        "provinceKey": "Metro Manila",
        "registeredVoters2025": 7_563_520,
        "population2024": 14_001_751,
    },
}

SENSITIVE_HEADER_NAMES = {"cookie", "set-cookie", "authorization"}


def fetch_url(url: str) -> dict[str, Any]:
    """Perform a passive read-only HTTP GET request."""
    req = urllib.request.Request(
        url,
        method="GET",
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json, text/html, */*",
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
                "headers": sanitize_headers(dict(resp.headers.items())),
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
            "headers": sanitize_headers(dict(exc.headers.items()) if exc.headers else {}),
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


def sanitize_headers(headers: dict[str, str]) -> dict[str, str]:
    """Remove cookie and authorization headers."""
    return {
        k: v
        for k, v in headers.items()
        if k.lower() not in SENSITIVE_HEADER_NAMES
    }


def sanitize_har_headers(header_list: list[dict[str, str]]) -> list[dict[str, str]]:
    """Convert HAR header list into sanitized name/value dicts without cookies."""
    cleaned: list[dict[str, str]] = []
    for item in header_list:
        name = str(item.get("name", ""))
        if name.lower() in SENSITIVE_HEADER_NAMES:
            continue
        cleaned.append({"name": name, "value": str(item.get("value", ""))})
    return cleaned


def header_lookup(headers: list[dict[str, str]], target_name: str) -> str | None:
    """Case-insensitive lookup in a list of HAR header dicts."""
    target_lower = target_name.lower()
    values = [h["value"] for h in headers if h.get("name", "").lower() == target_lower]
    return "; ".join(values) if values else None


def decode_cf_email(hex_str: str) -> str | None:
    """Decode Cloudflare data-cfemail hex obfuscation."""
    if not hex_str or len(hex_str) < 4 or len(hex_str) % 2 != 0:
        return None
    try:
        key = int(hex_str[:2], 16)
        return "".join(
            chr(int(hex_str[i : i + 2], 16) ^ key)
            for i in range(2, len(hex_str), 2)
        )
    except ValueError:
        return None


def decode_har_body(content: dict[str, Any]) -> bytes:
    """Decode HAR response content bytes, supporting base64 encoding."""
    text = content.get("text") or ""
    if content.get("encoding") == "base64":
        return base64.b64decode(text)
    return text.encode("utf-8")


def parse_rdap(rdap_bytes: bytes) -> dict[str, Any]:
    """Extract key registration metadata from GoDaddy RDAP JSON."""
    data = json.loads(rdap_bytes.decode("utf-8"))
    events = {
        e.get("eventAction"): e.get("eventDate")
        for e in data.get("events", [])
        if e.get("eventAction")
    }
    nameservers = [ns.get("ldhName") for ns in data.get("nameservers", []) if ns.get("ldhName")]

    registrar_name = None
    registrant_org = None
    for ent in data.get("entities", []):
        roles = ent.get("roles", [])
        vcard = ent.get("vcardArray", [None, []])
        fields = vcard[1] if isinstance(vcard, list) and len(vcard) > 1 else []
        fn_val = next((f[3] for f in fields if len(f) >= 4 and f[0] == "fn"), None)
        org_val = next((f[3] for f in fields if len(f) >= 4 and f[0] == "org"), None)
        if "registrar" in roles:
            registrar_name = fn_val
        if "registrant" in roles:
            registrant_org = org_val or fn_val

    return {
        "domain": data.get("ldhName"),
        "handle": data.get("handle"),
        "registrationDate": events.get("registration"),
        "expirationDate": events.get("registrar expiration"),
        "lastChangedDate": events.get("last changed"),
        "registrar": registrar_name,
        "registrantOrg": registrant_org,
        "nameservers": nameservers,
        "dnssecSigned": (data.get("secureDNS") or {}).get("delegationSigned"),
    }


def analyze_headers_security(headers: list[dict[str, str]]) -> dict[str, Any]:
    """Inspect presence/absence of key security and stack headers."""
    tracked = [
        "content-security-policy",
        "strict-transport-security",
        "x-content-type-options",
        "x-frame-options",
        "referrer-policy",
        "permissions-policy",
        "x-powered-by",
        "x-turbo-charged-by",
        "server",
        "cache-control",
    ]
    return {name: header_lookup(headers, name) for name in tracked}


def analyze_har(har_path: Path) -> dict[str, Any]:
    """Perform offline read-only audit of a user-captured HAR file."""
    raw = json.loads(har_path.read_text(encoding="utf-8", errors="replace"))
    entries = raw.get("log", {}).get("entries", [])

    home_entry: dict[str, Any] | None = None
    counter_entry: dict[str, Any] | None = None

    for entry in entries:
        url = entry.get("request", {}).get("url", "")
        status = entry.get("response", {}).get("status")
        if status != 200:
            continue
        if url in (f"{BASE_URL}/", BASE_URL) and home_entry is None:
            home_entry = entry
        elif f"{BASE_URL}/api/counter.php" in url and counter_entry is None:
            counter_entry = entry

    if home_entry is None or counter_entry is None:
        raise ValueError(
            "HAR file must include HTTP 200 responses for both "
            f"{BASE_URL}/ and {BASE_URL}/api/counter.php."
        )

    home_bytes = decode_har_body(home_entry["response"]["content"])
    home_html = home_bytes.decode("utf-8", errors="replace")
    home_sha256 = hashlib.sha256(home_bytes).hexdigest()
    home_headers = sanitize_har_headers(home_entry["response"].get("headers", []))

    counter_bytes = decode_har_body(counter_entry["response"]["content"])
    counter_json = json.loads(counter_bytes.decode("utf-8"))
    counter_sha256 = hashlib.sha256(counter_bytes).hexdigest()
    counter_headers = sanitize_har_headers(counter_entry["response"].get("headers", []))

    # Counter math
    claimed_count = int(counter_json["count"])
    provinces = {str(k): int(v) for k, v in counter_json.get("provinces", {}).items()}
    province_sum = sum(provinces.values())
    zero_provinces = sorted(k for k, v in provinces.items() if v == 0)
    min_prov = min(provinces.items(), key=lambda kv: kv[1]) if provinces else None
    max_prov = max(provinces.items(), key=lambda kv: kv[1]) if provinces else None

    goal_match = re.search(r"const\s+GOAL\s*=\s*(\d+)\s*;", home_html)
    goal_value = int(goal_match.group(1)) if goal_match else None
    goal_multiple = round(claimed_count / goal_value, 2) if goal_value else None

    # Endpoint and script checks
    sign_endpoint = re.search(r"const\s+SIGN_ENDPOINT\s*=\s*'([^']+)'", home_html)
    counter_endpoint = re.search(r"const\s+COUNTER_ENDPOINT\s*=\s*'([^']+)'", home_html)
    poll_match = re.search(r"setInterval\(\s*fetchServerCount\s*,\s*(\d+)\s*\)", home_html)
    min_sec_match = re.search(r"const\s+MIN_FORM_SECONDS\s*=\s*(\d+)\s*;", home_html)
    turnstile_match = re.search(r'data-sitekey="([^"]+)"', home_html)
    payload_match = re.search(r"body:\s*JSON\.stringify\(\{([^}]+)\}\)", home_html)
    storage_key_match = re.search(r"const\s+STORAGE_KEY\s*=\s*'([^']+)'", home_html)
    cookie_key_match = re.search(r"const\s+COOKIE_KEY\s*=\s*'([^']+)'", home_html)

    # Check whether email confirmation / OTP / voter ID is referenced
    has_confirmation_flow = bool(
        re.search(r"(confirm_email|verification_code|verify_email|otp|voter.?id)", home_html, re.I)
    )
    immediate_count_msg = (
        "Thank you. Your signature has been counted and this browser is now marked as signed."
        in home_html
    )

    # Privacy & governance checks
    cf_email_matches = re.findall(r'data-cfemail="([0-9a-fA-F]+)"', home_html)
    decoded_cf_emails = sorted(
        {e for h in cf_email_matches if (e := decode_cf_email(h)) is not None}
    )
    plaintext_emails_in_script = sorted(
        {
            email
            for email in decoded_cf_emails
            if email in home_html
        }
    )

    agree_onclick_match = re.search(
        r'id="privacyNotice".*?<button[^>]*onclick="([^"]+)"[^>]*>\s*I Agree\s*</button>',
        home_html,
        re.S | re.I,
    )
    has_privacy_page_link = bool(re.search(r'href=["\'][^"\']*(privacy|terms|about)', home_html, re.I))
    has_overseas_option = bool(re.search(r"(overseas|ofw|abroad)", home_html, re.I))

    # Official demographic scale context
    scale_context: dict[str, dict[str, Any]] = {}
    for label, ref in DEMOGRAPHIC_BENCHMARKS.items():
        pkey = str(ref["provinceKey"])
        claimed = claimed_count if pkey == "__TOTAL__" else provinces.get(pkey)
        voters = int(ref["registeredVoters2025"])
        pop = int(ref["population2024"])
        scale_context[label] = {
            "claimedSignatures": claimed,
            "comelec2025RegisteredVoters": voters,
            "pctOfRegisteredVoters": round((claimed / voters) * 100, 2) if claimed is not None else None,
            "psa2024Population": pop,
            "pctOfTotalPopulation": round((claimed / pop) * 100, 2) if claimed is not None else None,
        }

    return {
        "capturedAtHarUtc": home_entry.get("startedDateTime"),
        "homepage": {
            "url": home_entry["request"]["url"],
            "bytes": len(home_bytes),
            "sha256": home_sha256,
            "headers": home_headers,
            "securityHeaders": analyze_headers_security(home_headers),
        },
        "counterApi": {
            "url": counter_entry["request"]["url"],
            "bytes": len(counter_bytes),
            "sha256": counter_sha256,
            "headers": counter_headers,
            "securityHeaders": analyze_headers_security(counter_headers),
            "claimedCount": claimed_count,
            "updatedAt": counter_json.get("updated_at"),
            "provinceCount": len(provinces),
            "provinceSum": province_sum,
            "countMinusProvinceSum": claimed_count - province_sum,
            "zeroCountProvinces": zero_provinces,
            "minProvince": {"name": min_prov[0], "count": min_prov[1]} if min_prov else None,
            "maxProvince": {"name": max_prov[0], "count": max_prov[1]} if max_prov else None,
            "goal": goal_value,
            "goalMultiple": goal_multiple,
            "rawData": counter_json,
        },
        "signingAndVerification": {
            "signEndpoint": sign_endpoint.group(1) if sign_endpoint else None,
            "counterEndpoint": counter_endpoint.group(1) if counter_endpoint else None,
            "pollIntervalMs": int(poll_match.group(1)) if poll_match else None,
            "minFormSeconds": int(min_sec_match.group(1)) if min_sec_match else None,
            "turnstileSitekey": turnstile_match.group(1) if turnstile_match else None,
            "signPayloadSource": payload_match.group(1).strip() if payload_match else None,
            "sendsDigitalFingerprintField": (
                "fingerprint" in payload_match.group(1).lower() if payload_match else False
            ),
            "sendsConsentField": (
                "consent" in payload_match.group(1).lower() if payload_match else False
            ),
            "clientEmailConfirmationFlowFound": has_confirmation_flow,
            "immediateCountConfirmationMessage": immediate_count_msg,
            "clientDedupeStorageKey": storage_key_match.group(1) if storage_key_match else None,
            "clientDedupeCookieKey": cookie_key_match.group(1) if cookie_key_match else None,
            "hasOverseasOption": has_overseas_option,
        },
        "privacyGovernance": {
            "decodedCfEmails": decoded_cf_emails,
            "plaintextEmailsExposedInInlineScript": plaintext_emails_in_script,
            "agreeButtonHandler": agree_onclick_match.group(1).strip() if agree_onclick_match else None,
            "hasPrivacyTermsOrAboutLinks": has_privacy_page_link,
        },
        "demographicScaleContext": scale_context,
    }


def format_sanitized_headers_txt(har_audit: dict[str, Any]) -> str:
    """Format sanitized HAR headers for archival."""
    lines = [
        "# Sanitized Browser HAR Response Headers (Cookies & Session Tokens Stripped)",
        f"# Capture timestamp: {har_audit['capturedAtHarUtc']}",
        "",
        f"## GET/POST {har_audit['homepage']['url']}",
        f"# SHA-256 of decoded HTML ({har_audit['homepage']['bytes']} bytes): {har_audit['homepage']['sha256']}",
    ]
    for h in har_audit["homepage"]["headers"]:
        lines.append(f"{h['name']}: {h['value']}")
    lines.extend(
        [
            "",
            f"## GET {har_audit['counterApi']['url']}",
            f"# SHA-256 of JSON ({har_audit['counterApi']['bytes']} bytes): {har_audit['counterApi']['sha256']}",
        ]
    )
    for h in har_audit["counterApi"]["headers"]:
        lines.append(f"{h['name']}: {h['value']}")
    return "\n".join(lines) + "\n"


def run_diagnostics(
    har_path: Path | None = None,
    skip_live: bool = False,
    save_dir: Path | None = None,
) -> dict[str, Any]:
    """Run passive checks and optional HAR audit."""
    checked_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    live_rdap: dict[str, Any] = {"skipped": True}
    live_home: dict[str, Any] = {"skipped": True}

    if not skip_live:
        rdap_res = fetch_url(RDAP_URL)
        live_rdap = {
            "skipped": False,
            "url": RDAP_URL,
            "status": rdap_res["status"],
            "ok": rdap_res["ok"],
            "error": rdap_res["error"],
            "parsed": parse_rdap(rdap_res["body"]) if rdap_res["ok"] and rdap_res["body"] else None,
        }

        home_res = fetch_url(f"{BASE_URL}/")
        live_home = {
            "skipped": False,
            "url": f"{BASE_URL}/",
            "status": home_res["status"],
            "ok": home_res["ok"],
            "cfMitigated": home_res["headers"].get("cf-mitigated")
            or home_res["headers"].get("Cf-Mitigated"),
            "server": home_res["headers"].get("server") or home_res["headers"].get("Server"),
            "error": home_res["error"],
        }

    har_audit = analyze_har(har_path) if har_path is not None else None

    # Strip bulky rawData from the main verification JSON copy if saving separately
    report_har = None
    raw_counter_data = None
    if har_audit is not None:
        report_har = json.loads(json.dumps(har_audit))
        raw_counter_data = report_har["counterApi"].pop("rawData", None)

    report: dict[str, Any] = {
        "checkedAtUtc": checked_at,
        "target": BASE_URL,
        "methodology": (
            "Passive read-only RDAP and non-bypassed HTTP GET checks, plus optional "
            "offline analysis of a sanitized user-captured browser HAR."
        ),
        "livePassiveChecks": {
            "rdap": live_rdap,
            "homepageNonBrowserGet": live_home,
        },
        "harAudit": report_har,
    }

    if save_dir is not None:
        save_dir.mkdir(parents=True, exist_ok=True)
        if raw_counter_data is not None:
            (save_dir / "api-counter.json").write_text(
                json.dumps(raw_counter_data, separators=(",", ":")) + "\n",
                encoding="utf-8",
            )
        if har_audit is not None:
            (save_dir / "har-headers.txt").write_text(
                format_sanitized_headers_txt(har_audit),
                encoding="utf-8",
            )
        (save_dir / "verification-output.json").write_text(
            json.dumps(report, indent=2) + "\n",
            encoding="utf-8",
        )

    return report


def fmt_int(value: int | None) -> str:
    return f"{value:,}" if value is not None else "unavailable"


def print_human_report(report: dict[str, Any]) -> None:
    print(f"Impeach Sara Duterte — Read-Only Technical Verification ({report['checkedAtUtc']})")
    print("=" * 72)

    rdap = report["livePassiveChecks"]["rdap"]
    home = report["livePassiveChecks"]["homepageNonBrowserGet"]

    print("\n[1] Live Passive Infrastructure Checks")
    if rdap.get("skipped"):
        print("  RDAP check                        : skipped (--skip-live)")
    elif rdap.get("parsed"):
        p = rdap["parsed"]
        print(f"  RDAP registration date            : {p['registrationDate']}")
        print(f"  RDAP registrar                    : {p['registrar']}")
        print(f"  RDAP registrant org               : {p['registrantOrg']}")
        print(f"  RDAP nameservers                  : {', '.join(p['nameservers'])}")
        print(f"  RDAP DNSSEC signed                : {p['dnssecSigned']}")
    else:
        print(f"  RDAP error                        : {rdap.get('error')}")

    if home.get("skipped"):
        print("  Non-browser HTTP GET              : skipped (--skip-live)")
    else:
        print(
            f"  Non-browser HTTP GET /            : HTTP {home.get('status')} "
            f"(server={home.get('server')}, cf-mitigated={home.get('cfMitigated')})"
        )

    har = report["harAudit"]
    if har is None:
        print("\n[2] Offline Browser HAR Audit")
        print("  No --har file provided. Supply --har <capture.har> to inspect HTML/JS/API.")
        return

    c = har["counterApi"]
    s = har["signingAndVerification"]
    p = har["privacyGovernance"]
    hsec = har["homepage"]["securityHeaders"]

    print(f"\n[2] Counter API & Goal Arithmetic (HAR: {har['capturedAtHarUtc']})")
    print(f"  /api/counter.php claimed count    : {fmt_int(c['claimedCount'])}")
    print(f"  Sum of {c['provinceCount']} provinces             : {fmt_int(c['provinceSum'])}")
    print(f"  Claimed minus province sum        : {fmt_int(c['countMinusProvinceSum'])}")
    print(f"  Zero-count provinces              : {len(c['zeroCountProvinces'])}")
    if c["minProvince"] and c["maxProvince"]:
        print(f"  Min / Max province                : {c['minProvince']['name']} ({c['minProvince']['count']:,}) / {c['maxProvince']['name']} ({c['maxProvince']['count']:,})")
    print(f"  Campaign GOAL constant            : {fmt_int(c['goal'])} ({c['goalMultiple']}x exceeded)")

    print("\n[3] Official Demographic Scale Context (PSA 2024 / COMELEC May 2025)")
    for label, row in har["demographicScaleContext"].items():
        print(
            f"  - {label:<18}: {row['claimedSignatures']:>10,} / {row['comelec2025RegisteredVoters']:>10,} "
            f"voters ({row['pctOfRegisteredVoters']:>5.2f}%) | {row['pctOfTotalPopulation']:>5.2f}% of pop."
        )

    print("\n[4] Signing Flow & Privacy Governance")
    print(f"  POST endpoint                     : {s['signEndpoint']}")
    print(f"  POST JSON payload fields          : {s['signPayloadSource']}")
    print(f"  Email confirmation / OTP step     : {s['clientEmailConfirmationFlowFound']} (immediate count={s['immediateCountConfirmationMessage']})")
    print(f"  Sends digital fingerprint field   : {s['sendsDigitalFingerprintField']}")
    print(f"  Sends consent field               : {s['sendsConsentField']}")
    print(f"  \"I Agree\" button onclick          : {p['agreeButtonHandler']}")
    print(f"  Decoded CF contact email          : {', '.join(p['decodedCfEmails'])}")
    print(f"  Plaintext email in inline JS      : {', '.join(p['plaintextEmailsExposedInInlineScript']) or 'none'}")
    print(f"  Privacy / Terms / About links     : {p['hasPrivacyTermsOrAboutLinks']}")

    print("\n[5] Origin Headers & Stack (Sanitized HAR)")
    print(f"  Homepage HTML SHA-256             : {har['homepage']['sha256'][:16]}.. ({har['homepage']['bytes']:,} B)")
    print(f"  X-Powered-By / LiteSpeed          : {hsec['x-powered-by']} | {hsec['x-turbo-charged-by']}")
    print(f"  Content-Security-Policy (origin)  : {hsec['content-security-policy'] or 'MISSING'}")
    print(f"  Strict-Transport-Security         : {hsec['strict-transport-security'] or 'MISSING'}")
    print(f"  X-Frame-Options / nosniff         : {hsec['x-frame-options']} / {hsec['x-content-type-options']}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Read-only technical verifier for https://impeachsaraduterte.com/"
    )
    parser.add_argument(
        "--har",
        type=Path,
        default=None,
        help="Optional path to a browser-exported HAR file for offline read-only audit.",
    )
    parser.add_argument(
        "--skip-live",
        action="store_true",
        help="Skip live RDAP and HTTP GET requests.",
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
        help="Directory to save sanitized api-counter.json, har-headers.txt, and verification-output.json.",
    )
    args = parser.parse_args()

    report = run_diagnostics(har_path=args.har, skip_live=args.skip_live, save_dir=args.save)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print_human_report(report)

    if args.har is not None:
        return 0 if report["harAudit"] is not None else 1
    return 0 if report["livePassiveChecks"]["rdap"].get("ok") else 1


if __name__ == "__main__":
    sys.exit(main())
