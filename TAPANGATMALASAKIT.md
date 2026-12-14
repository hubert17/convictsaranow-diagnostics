# `tapangatmalasakit.org` — Read-Only Technical Diagnostics & Verification

**Independent code, public RPC, security, and privacy-governance inspection of `https://tapangatmalasakit.org/`**

> **Diagnostics Index:** [`convictsaranow.com` Report](README.md) · [`impeachsaraduterte.com` Report](IMPEACHSARADUTERTE.md) · [`tapangatmalasakit.org` Report](TAPANGATMALASAKIT.md) · **Public Explainer Tabs:** [`convictsaranow.com`](https://hubert17.github.io/convictsaranow-diagnostics/) | [`impeachsaraduterte.com`](https://hubert17.github.io/convictsaranow-diagnostics/impeachsaraduterte/) | [`tapangatmalasakit.org`](https://hubert17.github.io/convictsaranow-diagnostics/tapangatmalasakit/)

- **Live Snapshot Captured:** `2026-12-14T14:52:29Z` (UTC) / `22:52 PHT`
- **Public Explainer (GitHub Pages):** [`https://hubert17.github.io/convictsaranow-diagnostics/tapangatmalasakit/`](https://hubert17.github.io/convictsaranow-diagnostics/tapangatmalasakit/)
- **Reproducible Verifier:** [`scripts/verify_tapang.py`](scripts/verify_tapang.py) (zero third-party dependencies, Python 3 stdlib, strictly read-only)
- **Archived Evidence:** [`evidence/tapangatmalasakit/2026-12-14/`](evidence/tapangatmalasakit/2026-12-14/) (raw public RPC responses, DNS/RDAP, HTTP headers, TLS cert, minimal verbatim code excerpts, SHA-256 checksums)

---

## Plain-Language Summary (For Everyday Readers)

Unlike `convictsaranow.com` and `impeachsaraduterte.com`—both of which claim tens of millions (`24.9M` and `18.06M`) of `"Total Verified Signatures"` in central databases—`https://tapangatmalasakit.org/` (*"Tapang at Malasakit · Petition the Senate: ACQUIT VP Sara"*) works differently: it builds a personalized petition email in the browser and opens `mailto:` in the visitor's **own email app** addressed to Philippine Senators.

A passive read-only inspection of its public HTML, JavaScript, DNS/RDAP records, and public RPC endpoints establishes four concrete facts—highlighting both **stronger engineering/disclosure practices** and **real caveats**:

| Public Metric / Technical Control | Dec 14, 2026 Snapshot (`14:52:29Z` / `22:52 PHT`) |
|---|---|
| **`petitions_prepared`** (labeled `"petitions sent to the Senate"`) | **`311,389`** (zero hardcoded JS offsets; counts `mailto:` opens) |
| **`confirmed`** (labeled `"of the 32 Million"`) | **`596,715`** (phones tapping `"Yes, I am"`, Dec 11–14) |
| **`engagements`** | **`1,242,532`** (daily per-phone visits/emails/texts/shares/comments) |
| **Map Totals (`public_place_totals_v2`)** | **`317,659`** placed across `142` rows (`83` PH [`82` prov. + NCR] = `240,355`, `59` Intl = `77,304`; `60.98%` GPS-pinned) |
| **Default PII Collection (`optin: false`)** | **Zero PII stored by default**; optional Bcc `"Count me in"` is unchecked by default |

1. **Zero hardcoded offsets and an honest `"How we count"` disclosure—yet `"sent"` cannot be verified.** All public counters come directly from `/api/rpc/public_totals` and `/api/rpc/public_place_totals_v2` with zero hardcoded starting baselines. Its built-in `#s-how` disclosure explicitly explains in English, Tagalog, and Bisaya that `petitions_prepared` is counted when the `mailto:` petition opens in a visitor's email app (*"We cannot see the Send button"*), and that Dec 11–12 counted returning phones again each day. However:
   - The landing screen labels `petitions_prepared` as **`"petitions sent to the Senate"`** even though actual sending and inbox delivery cannot be observed.
   - `4` of `24` Senators in `get_live_campaign` have `email: null`, while many listed target addresses are public Gmail/office addresses subject to bounces or provider delivery delays.
   - While `/api/confirm` (the petitioner badge) checks Cloudflare Turnstile (`0x4AAAAAAGuk-6LZYehIqSBX`), `record_actions` and `record_place_v2` post directly to Supabase using only the public `publishableKey` and a daily-rotating client `deviceId()` without Turnstile.
2. **Strongest privacy defaults of the three sites, with real governance gaps.** By default, the site stores no name or email (sending happens from your own mail app), `"Count me in"` (`join+<province>.<lang>[.p]@tapangatmalasakit.org` Bcc) defaults to `optin: false`, optional GPS province lookup runs locally in the browser via `/geo/*.json` without sending coordinates, and `#s-privacy` includes a RA 10173 notice and self-service `#leaveForm` (`request_leave`). Still, `#s-privacy` names **no legal entity, physical address, Data Protection Officer (DPO), or contact email**; `/privacy`, `/terms`, and `/about` return HTTP `404`; the `.org` domain is 4 days old (`2026-12-10`, registrant redacted); and `get_live_campaign` publicly exposes `test_email` (`tayocommune@gmail.com`) and `test_mobile` (`09673116305`).
3. **Strongest client & DNS security posture of the three sites, with two transport gaps.** The site uses **DNSSEC** (`signedDelegation`), **DMARC `p=reject`**, SHA-256 hash-pinned `<meta http-equiv="Content-Security-Policy">`, `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `nosniff`, and zero ad trackers. However, **plaintext `http://tapangatmalasakit.org/` returns `HTTP 200 OK` without redirecting to HTTPS** (causing browsers to ignore its HSTS header on plain HTTP), and **`www.tapangatmalasakit.org` does not resolve (`NXDOMAIN`)**.
4. **No malware or credential-stealing behavior was observed** during this read-only check (though this is not a comprehensive backend security audit).

![Public metrics breakdown on tapangatmalasakit.org showing 311,389 petitions prepared, 596,715 phones tapping Yes, 1,242,532 daily engagements, and 240,355 PH vs 77,304 Overseas placed counts](assets/tapang-metrics-breakdown.svg)

---

## What This Audit Proves vs. What It Does Not Claim

| What Is Technically Proven (`evidence/tapangatmalasakit/2026-12-14/`) | What This Audit Does Not Claim |
|---|---|
| `tapangatmalasakit.org` has **zero hardcoded client-side offsets**, discloses in `#s-how` that *"We cannot see the Send button,"* and counts `petitions_prepared` (`311,389`) when `mailto:` opens—while labeling it `"petitions sent to the Senate"`. | It does **not** claim what percentage of those `311,389` opened drafts were actually sent by users or delivered to Senators' inboxes. |
| `/api/confirm` checks Cloudflare Turnstile, whereas `record_actions` (feeding daily `engagements`) posts directly to Supabase with a client-generated daily `deviceId()` and no Turnstile token. | It does **not** claim whether Supabase applies hidden server-side rate limits or abuse filtering on `record_actions`, nor inspect private Supabase database rows. |
| Default flow sends zero PII to the organizer (`optin: false`), resolves GPS locally in-browser, and provides `#s-privacy` + `#leaveForm`, while omitting any legal entity/DPO/contact email and serving `404` on `/privacy`, `/terms`, `/about`. | It does **not** issue a legal ruling on Philippine Data Privacy Act (**RA 10173**) compliance—that authority belongs to the **National Privacy Commission (NPC)**. |
| Plaintext `http://tapangatmalasakit.org/` returns `HTTP 200 OK` without redirecting to HTTPS, `www.` fails DNS lookup, and `get_live_campaign` exposes `test_email`/`test_mobile`, while HTTPS serves hash-pinned CSP, DNSSEC, and DMARC `p=reject` with no malware observed. | It is **not** a penetration test or server-side audit of the Cloudflare Worker or Supabase backend. |

---

## Verify It Yourself

Every finding below comes from strictly public GET requests and the same read-only POST RPCs that any visitor's browser runs on page load:

### Option A: Zero-Dependency Python Verifier (`scripts/verify_tapang.py`)

```bash
python3 scripts/verify_tapang.py
# Or structured JSON:
python3 scripts/verify_tapang.py --json
```

### Option B: Check Directly in Your Browser

1. Open `https://tapangatmalasakit.org/`, tap **"Yes, I am"**, then tap **"How we count"** at the bottom to read the full English / Tagalog / Bisaya methodology disclosure (`"We cannot see the Send button"`).
2. Tap **"Privacy notice"** at the bottom and check step 3 (**Send**) to verify **"Count me in"** is unchecked by default—and notice whether any organization name, DPO, or contact email appears in the Privacy Notice.
3. Visit `http://tapangatmalasakit.org/` (explicit `http://`) or check `curl -I http://tapangatmalasakit.org/` to observe `HTTP/1.1 200 OK` without an HTTPS redirect.

---

## Full Technical Forensic Audit

### Pillar 1: Counter Architecture, `"How we count"` Disclosure & Telemetry Split

#### 1.1 Data-Flow Architecture

```mermaid
flowchart LR
  subgraph Client["Visitor Browser (Single-Page HTML + Inline JS)"]
    Ask["Screen 0: 'Yes, I am'<br/>count('yes') -> confirmed"]
    Composer["Steps 1–3: Mailto Composer<br/>count('email') on mailto: open<br/>optin: false by default"]
    Geo["Local GPS / Province Picker<br/>Static /geo/*.json (coords stay local)"]
  end

  subgraph Edge["Cloudflare Worker + Edge Cache (30s)"]
    Totals["POST /api/rpc/public_totals<br/>prepared: 311,389 | confirmed: 596,715<br/>engagements: 1,242,532"]
    Confirm["POST /api/confirm<br/>Verifies Turnstile (0x4AAAAAAGuk-...)<br/>Assigns petitioner badge #"]
  end

  subgraph DB["Supabase Backend (bnfnbaoszetkewdqulcr.supabase.co)"]
    Actions["POST /rest/v1/rpc/record_actions<br/>Daily deviceId() in localStorage<br/>No Turnstile token attached"]
    Place["POST /rest/v1/rpc/record_place_v2<br/>142 rows: 240,355 PH + 77,304 Intl<br/>193,721 GPS-pinned (60.98%)"]
  end

  Ask --> Actions
  Composer -->|"mailto: opens user email app"| MailApp["User's Own Email App<br/>(Optional Bcc if opted in)"]
  Composer --> Confirm
  Geo --> Place
  Totals --> Client
```

#### 1.2 Live Public RPC Reconciliation (`2026-12-14T14:52:29Z`)

- **`POST /api/rpc/public_totals`:** Returned `confirmed: 596715`, `countries: 57`, `provinces: 83`, `engagements: 1242532`, `petitions_prepared: 311389`.
- **`POST /api/rpc/public_place_totals_v2`:** Returned `142` geographic rows (`83` Philippine entries [`82` provinces + `Metro Manila`/NCR] totaling `240,355` and `59` international countries/territories totaling `77,304` = **`317,659`** placed total, of which **`193,721`** or **`60.98%`** were locally GPS-pinned). Note that `317,659` exceeds `311,389` `petitions_prepared` by `6,270` (`2.0%`), which is consistent with `count()` calling `record_place_v2` for `email`, `text`, **or** `comment` actions.
- **Label vs. measurement:** `showTotals()` renders `totals.petitions_prepared` into `#petN` under the label **`"petitions sent to the Senate"`**, while `HOW_TXT` candidly states: *"Counted when the petition opens in a person's own email app, ready to send... We cannot see the Send button."*
- **Telemetry Turnstile gap:** `/api/confirm` validates a Turnstile token at the Cloudflare Worker, whereas `flushCounts()` posts `record_actions` directly to Supabase with only the public `publishableKey` and a client-generated `deviceId()` (rotated daily in `localStorage` under `tamp.dev`).

#### 1.3 Independent Corroboration & Live Growth Window (7:17 PM → 10:52 PM PHT)

Comparing an earlier independent snapshot published by **Art Samaniego Jr.** on **December 14, 2026 at 7:17 PM PHT** against our archived **10:52 PM PHT** (`14:52:29Z`) capture corroborates that all public counters move together from a live database with zero hardcoded client-side offsets:

| Metric (`public_totals` & `public_place_totals_v2`) | Art Samaniego Jr. (`7:17 PM PHT`) | Archived Snapshot (`10:52 PM PHT`) | Growth (~3h 35m) |
|---|---:|---:|---:|
| **`confirmed`** (`"Yes, I am"` taps) | `579,431` | `596,715` | **`+17,284`** (`+2.98%`) |
| **`petitions_prepared`** (labeled `"sent"`) | `303,022` | `311,389` | **`+8,367`** (`+2.76%`) |
| **`engagements`** | `1,206,219` | `1,242,532` | **`+36,313`** (`+3.01%`) |
| **Location API total (`n`)** | `309,189` | `317,659` | **`+8,470`** (`+2.74%`) |
| **Device-located (`n_located`)** | `188,747` (`61.05%`) | `193,721` (`60.98%`) | **`+4,974`** (`+2.64%`) |
| **Location minus Prepared gap** | `+6,167` | `+6,270` | `+103` |
| **Countries / PH Entries** | `57` / `83` (`82` prov. + NCR) | `57` / `83` (`82` prov. + NCR) | Unchanged |

Over the ~3.5-hour window, every metric grew proportionally within a tight `+2.64%` to `+3.01%` band, and his observation that location totals exceed `petitions_prepared` (`+6,167` → `+6,270`) because location can also be logged by `email`, `text`, or `comment` actions is directly confirmed by `count()` in client code (`if ((kind === 'email' || kind === 'text' || kind === 'comment') && S.country && !S.placeSent)`).

---

### Pillar 2: `mailto:` Delivery, Senator Target List & Local GPS Geofencing

- **Zero-server default delivery:** `mailto(addrs, subj, b)` constructs a standard `mailto:` URI targeting selected Senators in `To:`. Unless the user explicitly checks `"Count me in"` (`S.optin`), no `Bcc:` copy is sent to Tapang at Malasakit.
- **Target completeness (`get_live_campaign`):** Out of `24` Senators listed in `targets`, **`20` have email addresses** and **`4` (`Jinggoy Estrada`, `Loren Legarda`, `Bato dela Rosa`, `Rodante Marcoleta`) have `email: null`**. When all `4` are selected alone, the UI warns *"No email addresses yet for these senators."* Many listed Senator addresses are consumer Gmail or public senate/office addresses that can bounce or rate-limit bulk individual emails.
- **Local-only GPS lookup:** When the user taps **"Pin my location"**, `navigator.geolocation` runs purely on the device against static bounding-box/polygon files (`/geo/i.json`, `/geo/p/<province>.json`, `/geo/t/<province>.json`). Only `{p_country, p_province, p_located: true}` is sent to `record_place_v2`—never raw latitude/longitude.

---

### Pillar 3: Privacy Governance (PH RA 10173) & Exposed Test Config

- **What it gets right:**
  1. **Zero-PII default:** The organizer never receives the user's email address or name unless the user actively ticks `"Count me in"` (which sets `bcc=join+<province>.<lang>[.p]@tapangatmalasakit.org`).
  2. **Explicit RA 10173 disclosure & deletion form:** `#s-privacy` explicitly recognizes political support as Sensitive Personal Information under the Data Privacy Act of 2012, notes NPC complaint rights, and provides a self-service `#leaveForm` (`rpc('request_leave', { p_email, p_delete_all: true })`).
  3. **Daily-rotating anonymous device ID:** `deviceId()` generates a 16-byte random hex token keyed to the current PHT date (`YYYY-MM-DD:<hex>`).
- **Governance & operational gaps observed:**
  1. **No named legal entity, physical address, DPO, or contact email:** `#s-privacy` refers only to *"Tapang at Malasakit"* and *"the movement's publishers,"* providing no named Data Protection Officer or public privacy inquiry email.
  2. **`404` on standard legal routes & young anonymous domain:** Direct requests to `/privacy`, `/terms`, and `/about` return HTTP `404` (the Privacy Notice exists only as an in-app screen). `tapangatmalasakit.org` was registered **`2026-12-10T10:53:14Z`** via Cloudflare Registrar (`4` days old at capture) with registrant details redacted.
  3. **Exposed test metadata in `get_live_campaign`:** The public campaign JSON returns `settings.test_email` (`"tayocommune@gmail.com"`), `settings.test_mobile` (`"09673116305"`), and placeholder `content.pubmatUrl` (`"https://example.org/pubmat/en"`).

---

### Pillar 4: Infrastructure, Stack & Security Posture

| Component | Observed Evidence | Assessment |
|---|---|---|
| **Web Stack & Hosting** | Static/Worker-backed SPA on **Cloudflare** (`104.21.18.12`, `172.67.179.40`, `dilbert`/`serenity.ns.cloudflare.com`) + **Supabase** (`bnfnbaoszetkewdqulcr.supabase.co`); Google Trust Services TLS (`WE1`, valid `2026-12-10` to `2027-02-08`). | Modern edge architecture; zero third-party ad/analytics trackers observed. |
| **Client & HTTP Security** | Hash-pinned `<meta http-equiv="Content-Security-Policy">` (`'sha256-GyvxdR...'`, `'sha256-lZG49b...'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`); HTTP `content-security-policy: frame-ancestors 'none'`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `referrer-policy: strict-origin`, `permissions-policy: camera=(), microphone=(), geolocation=(self)`. | **Strongest client hardening** of the three audited websites. |
| **Plaintext HTTP & `www` DNS** | `http://tapangatmalasakit.org/` returns **`HTTP/1.1 200 OK`** with **no redirect to HTTPS**; `www.tapangatmalasakit.org` returns `NXDOMAIN`; `/favicon.ico` returns `404`. | **Transport misconfiguration:** browsers ignore `Strict-Transport-Security` received over plaintext HTTP (RFC 6797). |
| **DNS & Email Security** | **DNSSEC:** `signedDelegation` (`DS` record present). **Email:** Cloudflare Email Routing MX (`route1/2/3.mx.cloudflare.net`), SPF `include:_spf.mx.cloudflare.net ~all`, **DMARC `"v=DMARC1; p=reject;"`**. | **Strongest DNS & email anti-spoofing posture** of the three audited websites. |

---

## Methodology, Scope & Ethics Notice

All findings were collected using **100% passive, read-only inspection**:
- Public HTTP GET requests (`/`, `http://` apex, `/robots.txt`, `/sitemap.xml`, `/letter`, `/privacy`, `/terms`, `/about`).
- Public DNS (`dig`), PIR WHOIS, PIR RDAP, and TLS handshake (`openssl s_client`).
- Read-only public RPC POST calls (`public_totals`, `public_place_totals_v2`, `get_live_campaign`) identical to what every visitor's browser loads automatically on visit.

**What was NOT done:**
- Zero petitions were initiated or badges claimed (`/api/confirm`).
- Zero telemetry actions (`record_actions`, `record_place_v2`) or deletion requests (`request_leave`) were submitted.
- Zero private/admin routes (`/admin/`) were probed.
- The full 242 KB third-party HTML file is **not** redistributed in this repository.

---

## Evidence Archive Index (`evidence/tapangatmalasakit/2026-12-14/`)

- [`scripts/verify_tapang.py`](scripts/verify_tapang.py) — Zero-dependency Python 3 verifier.
- [`assets/tapang-metrics-breakdown.svg`](assets/tapang-metrics-breakdown.svg) — Public metrics & geographic placement breakdown chart.
- [`evidence/tapangatmalasakit/2026-12-14/api-public-totals.json`](evidence/tapangatmalasakit/2026-12-14/api-public-totals.json) — Raw response from `POST /api/rpc/public_totals`.
- [`evidence/tapangatmalasakit/2026-12-14/api-place-totals.json`](evidence/tapangatmalasakit/2026-12-14/api-place-totals.json) — Raw response from `POST /api/rpc/public_place_totals_v2` (142 rows).
- [`evidence/tapangatmalasakit/2026-12-14/api-live-campaign-summary.json`](evidence/tapangatmalasakit/2026-12-14/api-live-campaign-summary.json) — Summarized metadata from `POST /api/rpc/get_live_campaign`.
- [`evidence/tapangatmalasakit/2026-12-14/verification-output.json`](evidence/tapangatmalasakit/2026-12-14/verification-output.json) — Complete structured verification output from `verify_tapang.py`.
- [`evidence/tapangatmalasakit/2026-12-14/code-excerpts.md`](evidence/tapangatmalasakit/2026-12-14/code-excerpts.md) — Minimal verbatim excerpts with HTML SHA-256 checksum.
- [`evidence/tapangatmalasakit/2026-12-14/http-headers.txt`](evidence/tapangatmalasakit/2026-12-14/http-headers.txt) — HTTPS, plaintext HTTP `200`, `www.` DNS failure, `robots.txt`, `sitemap.xml`, and TLS cert.
- [`evidence/tapangatmalasakit/2026-12-14/dns-rdap.txt`](evidence/tapangatmalasakit/2026-12-14/dns-rdap.txt) — DNS records (with `DS` DNSSEC & DMARC `p=reject`), PIR WHOIS, and PIR RDAP output.
- [`evidence/tapangatmalasakit/2026-12-14/SHA256SUMS.txt`](evidence/tapangatmalasakit/2026-12-14/SHA256SUMS.txt) — Verification manifest for the evidence directory.
