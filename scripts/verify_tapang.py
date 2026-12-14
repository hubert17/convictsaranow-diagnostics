#!/usr/bin/env python3
"""
Read-only diagnostic verification script for https://tapangatmalasakit.org/.

Performs strictly passive HTTP GET checks against public pages, public PIR RDAP
records, and read-only public RPC endpoints invoked automatically on initial
page load (public_totals, public_place_totals_v2, get_live_campaign). Submits
no petitions, records no actions, and sends no leave/opt-in requests.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

TARGET_DOMAIN = "tapangatmalasakit.org"
BASE_URL = f"https://{TARGET_DOMAIN}"
HTTP_URL = f"http://{TARGET_DOMAIN}"
RDAP_URL = f"https://rdap.publicinterestregistry.org/rdap/domain/{TARGET_DOMAIN}"
CAMPAIGN_SLUG = "senate-trial-acquit"
USER_AGENT = "convictsaranow-diagnostics/1.0 (+https://github.com/hubert17/convictsaranow-diagnostics)"
TIMEOUT_SECONDS = 15

SENSITIVE_HEADER_NAMES = {"cookie", "set-cookie", "authorization"}


class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Prevent urllib from automatically following HTTP redirects."""

    def redirect_request(self, req: Any, fp: Any, code: int, msg: str, headers: Any, newurl: str) -> None:
        return None


def sanitize_headers(headers: dict[str, str]) -> dict[str, str]:
    """Strip cookie and authorization headers."""
    return {k: v for k, v in headers.items() if k.lower() not in SENSITIVE_HEADER_NAMES}


def fetch_url(url: str, follow_redirects: bool = True) -> dict[str, Any]:
    """Perform a passive read-only HTTP GET request."""
    req = urllib.request.Request(
        url,
        method="GET",
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html, application/json, application/xml, text/plain, */*",
            "Cache-Control": "no-cache",
        },
    )
    opener = (
        urllib.request.build_opener()
        if follow_redirects
        else urllib.request.build_opener(NoRedirectHandler())
    )
    try:
        with opener.open(req, timeout=TIMEOUT_SECONDS) as resp:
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


def post_public_rpc(fn_name: str, payload: dict[str, Any], apikey: str) -> tuple[Any, dict[str, Any]]:
    """Invoke a read-only public RPC endpoint identical to initial page load."""
    url = f"{BASE_URL}/api/rpc/{fn_name}"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={
            "User-Agent": USER_AGENT,
            "Content-Type": "application/json",
            "Accept": "application/json",
            "apikey": apikey,
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as resp:
            body = resp.read()
            parsed = json.loads(body.decode("utf-8"))
            return parsed, {
                "ok": True,
                "status": resp.status,
                "url": url,
                "headers": sanitize_headers(dict(resp.headers.items())),
                "body": body,
                "sha256": hashlib.sha256(body).hexdigest(),
                "error": None,
            }
    except urllib.error.HTTPError as exc:
        body = exc.read() if exc.fp else b""
        return None, {
            "ok": False,
            "status": exc.code,
            "url": url,
            "headers": sanitize_headers(dict(exc.headers.items()) if exc.headers else {}),
            "body": body,
            "sha256": hashlib.sha256(body).hexdigest() if body else None,
            "error": f"HTTP {exc.code}: {exc.reason}",
        }
    except Exception as exc:  # noqa: BLE001
        return None, {
            "ok": False,
            "status": None,
            "url": url,
            "headers": {},
            "body": b"",
            "sha256": None,
            "error": str(exc),
        }


def parse_pir_rdap(rdap_bytes: bytes) -> dict[str, Any]:
    """Extract key registration metadata from PIR .org RDAP JSON."""
    data = json.loads(rdap_bytes.decode("utf-8"))
    events = {
        e.get("eventAction"): e.get("eventDate")
        for e in data.get("events", [])
        if e.get("eventAction")
    }
    nameservers = sorted(
        ns.get("ldhName") for ns in data.get("nameservers", []) if ns.get("ldhName")
    )
    registrar = None
    for ent in data.get("entities", []):
        if "registrar" in ent.get("roles", []):
            vcard = ent.get("vcardArray", [None, []])
            fields = vcard[1] if isinstance(vcard, list) and len(vcard) > 1 else []
            registrar = next((f[3] for f in fields if len(f) >= 4 and f[0] == "fn"), None)
            break

    return {
        "domain": data.get("ldhName"),
        "registrationDate": events.get("registration"),
        "expirationDate": events.get("expiration"),
        "lastChangedDate": events.get("last changed"),
        "registrar": registrar,
        "nameservers": nameservers,
        "dnssecSigned": (data.get("secureDNS") or {}).get("delegationSigned"),
    }


def analyze_homepage_html(html_text: str) -> dict[str, Any]:
    """Inspect inline configuration, CSP meta tag, counter labels, and privacy controls."""
    meta_csp = re.search(
        r'<meta[^>]+http-equiv=["\']Content-Security-Policy["\'][^>]+content="([^"]+)"',
        html_text,
        re.I,
    )
    pk_match = re.search(r"publishableKey['\"]?\s*[:=]\s*['\"]([^'\"]+)['\"]", html_text)
    ts_match = re.search(r"turnstileKey['\"]?\s*[:=]\s*['\"]([^'\"]+)['\"]", html_text)
    supabase_match = re.search(r"https://[a-z0-9]+\.supabase\.co", html_text)
    poll_match = re.search(r"setInterval\(\s*refreshTotals\s*,\s*(\d+e?\d*)\s*\)", html_text)
    mail_domain_match = re.search(r"MAIL_DOMAIN\s*=\s*'([^']+)'", html_text)
    optin_default_match = re.search(r"optin:\s*(true|false)", html_text)

    has_how_txt = "HOW_TXT" in html_text and "We cannot see the Send button." in html_text
    has_privacy_screen = 'id="s-privacy"' in html_text
    has_leave_form = 'id="leaveForm"' in html_text and "request_leave" in html_text
    has_mailto_flow = "return 'mailto:'" in html_text
    has_direct_record_actions = "/rest/v1/rpc/record_actions" in html_text
    has_api_confirm = "'/api/confirm'" in html_text
    has_dpo_or_privacy_email = bool(
        re.search(r"(dpo|data protection officer|privacy@|@[a-z0-9.-]+\.[a-z]{2,})",
                  re.search(r'<section[^>]*id="s-privacy"[^>]*>.*?</section>', html_text, re.S).group(0)
                  if has_privacy_screen else "",
                  re.I)
    )

    poll_ms = None
    if poll_match:
        raw_poll = poll_match.group(1)
        poll_ms = int(float(raw_poll))

    return {
        "metaCsp": meta_csp.group(1) if meta_csp else None,
        "publishableKeyFound": bool(pk_match),
        "publishableKey": pk_match.group(1) if pk_match else None,
        "turnstileKey": ts_match.group(1) if ts_match else None,
        "supabaseOrigin": supabase_match.group(0) if supabase_match else None,
        "pollIntervalMs": poll_ms,
        "mailDomain": mail_domain_match.group(1) if mail_domain_match else None,
        "optinDefault": optin_default_match.group(1) == "true" if optin_default_match else None,
        "hasHowWeCountDisclosure": has_how_txt,
        "hasInAppPrivacyScreen": has_privacy_screen,
        "hasLeaveForm": has_leave_form,
        "hasMailtoDelivery": has_mailto_flow,
        "hasDirectSupabaseRecordActions": has_direct_record_actions,
        "hasWorkerConfirmEndpoint": has_api_confirm,
        "hasContactEmailOrDpoInPrivacyScreen": has_dpo_or_privacy_email,
    }


def summarize_place_totals(rows: list[dict[str, Any]]) -> dict[str, Any]:
    """Summarize public_place_totals_v2 rows."""
    ph_rows = [r for r in rows if r.get("country") == "PH"]
    intl_rows = [r for r in rows if r.get("country") != "PH"]
    total_n = sum(int(r.get("n", 0) or 0) for r in rows)
    total_located = sum(int(r.get("n_located", 0) or 0) for r in rows)
    ph_n = sum(int(r.get("n", 0) or 0) for r in ph_rows)
    intl_n = sum(int(r.get("n", 0) or 0) for r in intl_rows)
    top_10 = sorted(rows, key=lambda r: int(r.get("n", 0) or 0), reverse=True)[:10]
    return {
        "totalRows": len(rows),
        "phRows": len(ph_rows),
        "intlRows": len(intl_rows),
        "totalPlaced": total_n,
        "totalGpsPinned": total_located,
        "gpsPinnedPercent": round((total_located / total_n) * 100, 2) if total_n else None,
        "phPlaced": ph_n,
        "intlPlaced": intl_n,
        "top10": top_10,
    }


def summarize_campaign(camp: dict[str, Any]) -> dict[str, Any]:
    """Summarize get_live_campaign metadata without dumping full prose or contact PII."""
    targets = camp.get("targets") or []
    with_email = sum(1 for t in targets if t.get("email"))
    without_email = [t.get("name") for t in targets if not t.get("email")]
    content = camp.get("content") or {}
    raw_settings = camp.get("settings") or {}
    settings = dict(raw_settings)
    exposed_test_keys: list[str] = []
    for key in ("test_email", "test_mobile"):
        if settings.get(key):
            exposed_test_keys.append(key)
            settings[key] = "[REDACTED]"
    return {
        "slug": camp.get("slug"),
        "version": camp.get("version"),
        "publishedAt": camp.get("published_at"),
        "approvedLangs": camp.get("approved_langs"),
        "settings": settings,
        "exposedTestMetadataKeys": exposed_test_keys,
        "pubmatUrl": content.get("pubmatUrl"),
        "emailLimit": content.get("emailLimit"),
        "targetCount": len(targets),
        "targetsWithEmail": with_email,
        "targetsWithoutEmail": without_email,
    }


def run_diagnostics(save_dir: Path | None = None) -> dict[str, Any]:
    """Execute all passive read-only checks and assemble a structured report."""
    captured_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    home_res = fetch_url(f"{BASE_URL}/", follow_redirects=False)
    http_apex_res = fetch_url(f"{HTTP_URL}/", follow_redirects=False)
    letter_res = fetch_url(f"{BASE_URL}/letter", follow_redirects=False)
    privacy_res = fetch_url(f"{BASE_URL}/privacy", follow_redirects=False)
    terms_res = fetch_url(f"{BASE_URL}/terms", follow_redirects=False)
    about_res = fetch_url(f"{BASE_URL}/about", follow_redirects=False)
    rdap_res = fetch_url(RDAP_URL, follow_redirects=True)

    home_html = home_res["body"].decode("utf-8", errors="replace") if home_res["body"] else ""
    html_info = analyze_homepage_html(home_html)

    apikey = html_info.pop("publishableKey", None)

    totals_data = None
    totals_meta: dict[str, Any] = {"ok": False, "status": None, "error": "publishableKey not found"}
    places_data = None
    places_meta: dict[str, Any] = {"ok": False, "status": None, "error": "publishableKey not found"}
    campaign_data = None
    campaign_meta: dict[str, Any] = {"ok": False, "status": None, "error": "publishableKey not found"}

    if apikey:
        totals_data, totals_meta = post_public_rpc("public_totals", {"p_slug": CAMPAIGN_SLUG}, apikey)
        places_data, places_meta = post_public_rpc("public_place_totals_v2", {"p_slug": CAMPAIGN_SLUG}, apikey)
        campaign_data, campaign_meta = post_public_rpc("get_live_campaign", {}, apikey)

    place_summary = summarize_place_totals(places_data) if isinstance(places_data, list) else None
    campaign_summary = summarize_campaign(campaign_data) if isinstance(campaign_data, dict) else None
    rdap_parsed = parse_pir_rdap(rdap_res["body"]) if rdap_res["ok"] and rdap_res["body"] else None

    home_headers_lc = {k.lower(): v for k, v in home_res["headers"].items()}
    http_headers_lc = {k.lower(): v for k, v in http_apex_res["headers"].items()}

    report: dict[str, Any] = {
        "capturedAtUtc": captured_at,
        "target": BASE_URL,
        "methodology": (
            "Passive read-only HTTP GET checks on public pages and PIR RDAP, plus "
            "read-only POST RPC calls identical to initial browser load."
        ),
        "rdap": {
            "status": rdap_res["status"],
            "ok": rdap_res["ok"],
            "error": rdap_res["error"],
            "parsed": rdap_parsed,
        },
        "endpoints": {
            "httpsApex": {
                "status": home_res["status"],
                "bytes": len(home_res["body"]),
                "sha256": home_res["sha256"],
                "securityHeaders": {
                    "strict-transport-security": home_headers_lc.get("strict-transport-security"),
                    "content-security-policy": home_headers_lc.get("content-security-policy"),
                    "x-frame-options": home_headers_lc.get("x-frame-options"),
                    "x-content-type-options": home_headers_lc.get("x-content-type-options"),
                    "referrer-policy": home_headers_lc.get("referrer-policy"),
                    "permissions-policy": home_headers_lc.get("permissions-policy"),
                    "cross-origin-opener-policy": home_headers_lc.get("cross-origin-opener-policy"),
                },
            },
            "httpApexNoRedirect": {
                "status": http_apex_res["status"],
                "location": http_headers_lc.get("location"),
                "returnsPlaintext200WithoutRedirect": http_apex_res["status"] == 200,
            },
            "/letter": {
                "status": letter_res["status"],
                "location": {k.lower(): v for k, v in letter_res["headers"].items()}.get("location"),
            },
            "/privacy": {"status": privacy_res["status"]},
            "/terms": {"status": terms_res["status"]},
            "/about": {"status": about_res["status"]},
        },
        "clientCodeAudit": html_info,
        "publicTotals": totals_data,
        "placeTotalsSummary": place_summary,
        "liveCampaignSummary": campaign_summary,
    }

    if save_dir is not None:
        save_dir.mkdir(parents=True, exist_ok=True)
        if totals_data is not None:
            (save_dir / "api-public-totals.json").write_text(
                json.dumps(totals_data, indent=2) + "\n", encoding="utf-8"
            )
        if places_data is not None:
            (save_dir / "api-place-totals.json").write_text(
                json.dumps(places_data, indent=2) + "\n", encoding="utf-8"
            )
        if campaign_summary is not None:
            (save_dir / "api-live-campaign-summary.json").write_text(
                json.dumps(campaign_summary, indent=2) + "\n", encoding="utf-8"
            )
        (save_dir / "verification-output.json").write_text(
            json.dumps(report, indent=2) + "\n", encoding="utf-8"
        )

    return report


def fmt_int(value: int | None) -> str:
    return f"{value:,}" if value is not None else "unavailable"


def print_human_report(report: dict[str, Any]) -> None:
    print(f"Tapang at Malasakit — Read-Only Technical Verification ({report['capturedAtUtc']})")
    print("=" * 72)

    rdap = report["rdap"]["parsed"] or {}
    print("\n[1] Domain & DNS Governance (PIR RDAP)")
    print(f"  Registration date                 : {rdap.get('registrationDate')}")
    print(f"  Registrar                         : {rdap.get('registrar')}")
    print(f"  Nameservers                       : {', '.join(rdap.get('nameservers') or [])}")
    print(f"  DNSSEC signed                     : {rdap.get('dnssecSigned')}")

    totals = report.get("publicTotals") or {}
    places = report.get("placeTotalsSummary") or {}
    print("\n[2] Public Counters (/api/rpc/public_totals & public_place_totals_v2)")
    print(f"  petitions_prepared ('sent' label) : {fmt_int(totals.get('petitions_prepared'))}")
    print(f"  confirmed ('of the 32 Million')   : {fmt_int(totals.get('confirmed'))}")
    print(f"  engagements                       : {fmt_int(totals.get('engagements'))}")
    print(f"  provinces / countries             : {totals.get('provinces')} / {totals.get('countries')}")
    print(
        f"  place_totals rows / placed / GPS  : {places.get('totalRows')} rows | "
        f"{fmt_int(places.get('totalPlaced'))} placed | {fmt_int(places.get('totalGpsPinned'))} GPS-pinned "
        f"({places.get('gpsPinnedPercent')}%)"
    )

    code = report["clientCodeAudit"]
    camp = report.get("liveCampaignSummary") or {}
    print("\n[3] Delivery, Privacy & Disclosure Checks")
    print(f"  Delivery mechanism                : mailto: composer ({code['hasMailtoDelivery']})")
    print(f"  'How we count' disclosure         : {code['hasHowWeCountDisclosure']}")
    print(f"  Default 'Count me in' opt-in      : {code['optinDefault']}")
    print(f"  In-app #s-privacy & #leaveForm    : {code['hasInAppPrivacyScreen']} / {code['hasLeaveForm']}")
    print(f"  DPO/contact email in #s-privacy   : {code['hasContactEmailOrDpoInPrivacyScreen']}")
    print(f"  /privacy, /terms, /about HTTP     : {report['endpoints']['/privacy']['status']} / {report['endpoints']['/terms']['status']} / {report['endpoints']['/about']['status']}")
    print(f"  Direct un-Turnstiled record_actions: {code['hasDirectSupabaseRecordActions']}")
    print(f"  Targets w/ email vs null          : {camp.get('targetsWithEmail')} / {camp.get('targetCount')} (null: {', '.join(camp.get('targetsWithoutEmail') or [])})")
    if camp.get("exposedTestMetadataKeys"):
        print(
            "  Exposed test metadata keys        : "
            + ", ".join(camp["exposedTestMetadataKeys"])
            + " (values redacted)"
        )

    ep = report["endpoints"]
    print("\n[4] Transport & Security Posture")
    print(f"  https:// apex HTTP / bytes        : HTTP {ep['httpsApex']['status']} ({fmt_int(ep['httpsApex']['bytes'])} B)")
    print(f"  http:// apex (no redirect)        : HTTP {ep['httpApexNoRedirect']['status']} (plaintext 200={ep['httpApexNoRedirect']['returnsPlaintext200WithoutRedirect']})")
    print(f"  Hash-pinned <meta> CSP            : {bool(code['metaCsp'])}")
    print(f"  HTTP frame-ancestors / HSTS       : {ep['httpsApex']['securityHeaders'].get('content-security-policy')} | {ep['httpsApex']['securityHeaders'].get('strict-transport-security')}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Read-only technical verifier for https://tapangatmalasakit.org/"
    )
    parser.add_argument("--json", action="store_true", help="Output full structured JSON report.")
    parser.add_argument("--save", type=Path, default=None, help="Directory to save sanitized JSON evidence.")
    args = parser.parse_args()

    report = run_diagnostics(save_dir=args.save)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print_human_report(report)

    ok = report["endpoints"]["httpsApex"]["status"] == 200 and report["publicTotals"] is not None
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
