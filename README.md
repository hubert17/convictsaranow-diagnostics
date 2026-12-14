# `convictsaranow.com` — Read-Only Technical Diagnostics & Verification

**Independent code, public API, security, and data-integrity inspection of `https://convictsaranow.com/`**

- **Live Snapshot Captured:** `2026-12-14T12:25:20Z` (UTC) / `20:25 PHT`
- **Web Reader (GitHub Pages):** [`https://hubert17.github.io/convictsaranow-diagnostics/`](https://hubert17.github.io/convictsaranow-diagnostics/)
- **Reproducible Verifier:** [`scripts/verify.py`](scripts/verify.py) (zero third-party dependencies, Python 3 stdlib, strictly read-only)
- **Archived Evidence:** [`evidence/2026-12-14/`](evidence/2026-12-14/) (raw API responses, headers, DNS/RDAP, `/terms` snapshot, JS excerpts, SHA-256 checksums)

---

## Plain-Language Summary (For Everyday Readers)

When you visit `https://convictsaranow.com/` in English, the main page displays a large live counter labeled **"Total Verified Signatures"** showing nearly **24.9 million** signatures (`24,902,994` at the time of capture).

A direct check of the website's own public code and public database endpoints reveals four concrete technical facts:

| What Visitors See on the Homepage | What the Website's Own Database API Actually Reports |
|---|---:|
| **"Total Verified Signatures"** (`/api/public/reported-signup-total`) | **`24,902,994`** |
| **Confirmed Online Signatures in Database** (`/api/public/stats`) | **`7,941`** (`0.0319%`) |
| **Implied Static / Organizer-Reported Baseline** | **`24,895,053`** (`99.9681%`) |

1. **99.97% of the 24.9M number is not from online petition signers.** The website's own live database endpoint (`/api/public/stats`) reports **7,941** confirmed online signups across Luzon (`5,358`), Visayas (`907`), Mindanao (`395`), and Overseas (`1,281`). The remaining **24,895,053** comes from a static baseline—including numbers hardcoded directly in the browser JavaScript code.
2. **The website's own Tagalog code contradicts the English label.** In the exact same production JavaScript file, the English label reads `"Total Verified Signatures"`, whereas the Tagalog label reads `"Tala ng tagapag-organisa + mga nagpatala online"` (*"Organizer's tally + online registrants"*) and `"Manu-manong bilang na iniulat ng tagapag-organisa"` (*"Manual count reported by the organizer"*). English visitors are not told that 99.97% of the number is an unverified manual baseline.
3. **The website software itself is real, not malware or a credential-stealing phishing page.** It is a cleanly built Next.js application hosted on Vercel with strict security headers, Cloudflare Turnstile bot protection, and no advertising trackers.
4. **There is a legal/governance contradiction around collecting personal data.** The signing form is open and collecting names, email addresses, regions, and political-opinion consent (`"status": "open"`, `"launchReady": true`), even though the site's own `/terms` page still states: *"The petition is currently closed and this draft does not authorize signature collection."* The organizer is identified only as `"DPM"`, with a generic `@gmail.com` privacy contact (`newsph2000@gmail.com`) and an anonymous domain registered 3 days earlier (`2026-12-11`).

![Composition of displayed signature total showing 99.9681% static baseline vs 0.0319% live confirmed online DB records](assets/counter-composition.svg)

---

## Verify It Yourself in 5 Seconds

Every claim in this report comes from public endpoints and static files that your browser downloads automatically when visiting `convictsaranow.com`. You can verify the live numbers yourself without submitting anything or using special tools.

### Option A: Two `curl` commands (Mac / Linux / Git Bash)

```bash
# 1. What the homepage counter displays:
curl -s https://convictsaranow.com/api/public/reported-signup-total && echo ""

# 2. What the confirmed online database actually holds:
curl -s https://convictsaranow.com/api/public/stats && echo ""
```

### Option B: Run the zero-dependency verification script

```bash
python3 scripts/verify.py
# Or export structured JSON:
python3 scripts/verify.py --json
```

Sample output captured on `2026-12-14T12:25:20Z`:

```text
Convict Sara Now — Read-Only Technical Verification (2026-12-14T12:25:20Z)
========================================================================

[1] Headline Counter vs. Live Confirmed Database Records
  /api/public/reported-signup-total : 24,902,994
  /api/public/stats (live DB sum)   : 7,941
  /api/public/stats updatedAt       : 2026-12-14T12:25:06.061+00:00
  Implied non-online / baseline     : 24,895,053
  Online share of displayed total   : 0.0319%
  SSR initialTotal in HTML          : 24,902,995

[2] Hardcoded Client-Side Regional Constants Check
  Source chunk                      : /_next/static/immutable/chunks/1qeud3r8ch41g.js
  Hardcoded offset sum              : 24,893,556
  Displayed regional sum            : 24,901,497
  Headline minus regional sum gap   : 1,497
  Region breakdown:
    - LUZON   : offset 14,770,797 + live 5,358 = 14,776,155
    - VISAYAS : offset  6,033,939 + live   907 =  6,034,846
    - MINDANAO: offset  3,441,987 + live   395 =  3,442,382
    - OVERSEAS: offset    646,833 + live 1,281 =    648,114
```

---

## Full Technical Forensic Audit

### Pillar 1: Signature Counter Architecture, Hardcoded Offsets & EN/TL Label Mismatch

#### 1.1 Data-Flow Architecture

```mermaid
flowchart LR
  subgraph ClientJS["Public Client Bundle (1qeud3r8ch41g.js)"]
    C["Hardcoded Regional Constants (Module 36236)<br/>LUZON: 0xe1713b (14,774,587) - 3,790<br/>VISAYAS: 6,034,585 - 646<br/>MINDANAO: 3,442,256 - 269<br/>OVERSEAS: 647,809 - 976<br/>Total Offset = 24,893,556"]
    L["Label Dictionary (Module 32091)<br/>en: 'Total Verified Signatures'<br/>tl: 'Tala ng tagapag-organisa + mga nagpatala online'"]
    M["Monotonic Clamp (Module 42968)<br/>Math.max(ssrInitialTotal, polledTotal)"]
  end

  subgraph PublicAPI["Public Backend Endpoints (5s Poll)"]
    R["GET /api/public/reported-signup-total<br/>24,902,994"]
    S["GET /api/public/stats<br/>LUZON: 5,358 | VISAYAS: 907<br/>MINDANAO: 395 | OVERSEAS: 1,281<br/>Live DB Sum = 7,941"]
  end

  R --> M --> H["Homepage (/) & /petition Headline<br/>24,902,994"]
  L --> H
  S -->|"K(region, liveCount)"| Reg["/petition Regional Cards<br/>Sum = 24,901,497 (Gap: 1,497)"]
  C -->|"offset + liveCount"| Reg
```

#### 1.2 Hardcoded Client-Side Regional Constants (`1qeud3r8ch41g.js`, Module `36236`)

In `/_next/static/immutable/chunks/1qeud3r8ch41g.js` (SHA-256: `084a5f94cd47acb605a19f2cf3c5c2dd4e9ad2c9ed1726c76bff061854b2552b`), the regional counters on `/petition` are computed client-side using static constants baked directly into the JavaScript bundle:

```js
let b=new Intl.NumberFormat("en-PH").format,c={LUZON:{total:0xe1713b,confirmed:3790},VISAYAS:{total:6034585,confirmed:646},MINDANAO:{total:3442256,confirmed:269},OVERSEAS:{total:647809,confirmed:976}};a.s(["K",0,function(a,b){let d=c[a];return d.total+(b??d.confirmed)-d.confirmed},"L",0,b,"a",0,5e3],36236);
```

Notice `0xe1713b` in hex equals `14,774,587` in decimal. For any region, the formula `d.total + (b ?? d.confirmed) - d.confirmed` simplifies to `(constant offset) + (live confirmed count)`:

| Region | Hardcoded `total` | Hardcoded `confirmed` Snapshot | Constant Offset (`total - confirmed`) | Live `/api/public/stats` (`12:25:06Z`) | Rendered `/petition` Card Value |
|---|---:|---:|---:|---:|---:|
| **Luzon** | `14,774,587` (`0xe1713b`) | `3,790` | `14,770,797` | `5,358` | `14,776,155` |
| **Visayas** | `6,034,585` | `646` | `6,033,939` | `907` | `6,034,846` |
| **Mindanao** | `3,442,256` | `269` | `3,441,987` | `395` | `3,442,382` |
| **Overseas** | `647,809` | `976` | `646,833` | `1,281` | `648,114` |
| **Total** | **`24,899,237`** | **`5,681`** | **`24,893,556`** | **`7,941`** | **`24,901,497`** |

![Regional breakdown comparing hardcoded client JS offsets against live confirmed online DB counts](assets/regional-breakdown.svg)

#### 1.3 Unexplained Gap Between Headline Total and Regional Sum + Monotonic Clamping

- At `2026-12-14T12:25:20Z`, `/api/public/reported-signup-total` returned **`24,902,994`**, while the sum of the 4 regional cards rendered right below it on `/petition` was **`24,901,497`** — leaving an unexplained **`1,497` discrepancy** between the two totals on the same page.
- During an earlier 38-second observation window (`12:11:10Z` to `12:11:48Z`), the headline total incremented from `24,902,757` to `24,902,761` (`+4`) while `/api/public/stats` incremented from `7,810` to `7,815` (`+5`), and the gap stood at `1,390`–`1,391`. Over the subsequent ~14 minutes (`12:11Z` → `12:25Z`), the gap widened from `1,390` to `1,497`, showing that the server-side baseline behind `reported-signup-total` and the client-side hardcoded regional offsets are not derived from a single reconciled source.
- Additionally, module `42968` wraps the polled value in `Math.max(a, c?.total ?? a)`, where `a` is the server-rendered `initialTotal`. Consequently, even if the backend figure dropped, the client UI cannot display a lower number during an active session.

#### 1.4 English vs. Tagalog Label Contradiction (`1qeud3r8ch41g.js`, Module `32091`)

The exact same homepage counter component renders fundamentally different descriptions depending on the language toggle:

```js
let r = {
  en: {
    tally: "Total Verified Signatures",
    combined: "Total Verified Signatures",
    loading: "Loading live counts…",
    live: "Live Count",
    stale: "Showing the last available online counts."
  },
  tl: {
    tally: "Manu-manong bilang na iniulat ng tagapag-organisa",
    combined: "Tala ng tagapag-organisa + mga nagpatala online",
    loading: "Kinukuha ang live na bilang…",
    live: "Live na Bilang",
    stale: "Ipinapakita ang huling nakuhang bilang online."
  }
};
```

- **Tagalog `tally`** literally translates to: *"Manual count reported by the organizer."*
- **Tagalog `combined`** literally translates to: *"Organizer's tally + online registrants."*
- **DOM & API naming**: On `/petition` (`09ie_mxdqfrgj.js`, module `40486`), the container uses `id="reported-hand-count"` and displays `"TOTAL REPORTED SIGNUPS"`, while the API endpoint is `/api/public/reported-signup-total`.
- Yet on the default English homepage (`/`), both `tally` and `combined` are surfaced as **`Total Verified Signatures`** alongside a green **`Live Count`** badge, with no inline disclosure explaining that `99.9681%` of the number is an unverified manual figure.

---

### Pillar 2: Infrastructure, Stack & Security Posture (What Works Well & What Doesn't)

From a software engineering standpoint, the site is **not** a low-effort spoof or malware dropper. It is a custom-built Next.js App Router application with above-average browser security hardening alongside several domain/email provenance gaps.

| Component | Observed Evidence | Assessment |
|---|---|---|
| **Web Stack & Hosting** | Next.js App Router + Turbopack on Vercel (`216.150.1.1`, `sin1` → `iad1` edge/origin); Let's Encrypt TLS (`YE1`, valid `2026-12-12` to `2027-03-12`). | **Solid.** Modern production framework and TLS setup. |
| **HTTP Security Headers** | `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, strict `Content-Security-Policy` (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`, third-party origins restricted to `https://challenges.cloudflare.com`). | **Strong.** Only standard Next.js caveat is `'unsafe-inline'` in `script-src` / `style-src` (no CSP nonces). |
| **Client Privacy & Trackers** | Zero analytics/ad trackers (no GA, Meta Pixel, PostHog, or third-party scripts in CSP or chunks). Privacy verification token is read from `window.location.hash` (`#token`), avoiding HTTP `Referer` or server URL log leakage. | **Strong.** Clean client-side telemetry hygiene. |
| **Bot Mitigation** | Cloudflare Turnstile explicit widget (`sitekey: 0x4AAAAAAGsNaWvgBKsWruUa`) on both `/petition/sign` and `/privacy/request`. | **Good** standard protection against automated form spam. |
| **Domain Age & Provenance** | Registered **`2026-12-11T16:46:49Z`** at GoDaddy; registrant masked via **Domains By Proxy, LLC** (`ns53/54.domaincontrol.com`); **DNSSEC unsigned**. | **Low institutional provenance.** Domain is 3 days old at capture with full WHOIS privacy proxy. |
| **Email DNS Authentication** | Apex `convictsaranow.com` has **no `MX` record** and **no `SPF` (`TXT`) record**; only a default GoDaddy `_dmarc` record (`v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;`). | **Incomplete.** Because the site relies on email confirmation, transactional mail must originate from a separate/subdomain sender; the apex domain lacks SPF protection against spoofing. |
| **Subdomain & Route Hygiene** | `https://www.convictsaranow.com/` returns `307` temporary redirect instead of permanent `301`/`308` (though `http://` apex returns `308`). `/about` returns `404`. | **Minor.** |

---

### Pillar 3: Privacy Governance (PH RA 10173) & Draft `/terms` Contradiction

The site collects Sensitive Personal Information under the Philippine **Data Privacy Act of 2012 (RA 10173)**—specifically full names, email addresses, geographic region/province, and an attestation expressing a political opinion—yet exhibits a direct contradiction between its live API state and its published `/terms` page:

1. **Live Collection Enabled (`/api/public/settings`):**
   ```json
   {
     "status": "open",
     "signingConfigured": true,
     "launchReady": true,
     "consentVersion": "2026-12-12-v1",
     "eligibilityText": null
   }
   ```
   Visiting `/petition/sign` renders the live form and submits to `POST /api/signatures/start`.

2. **Published `/terms` Says Collection Is Closed & Unauthorized:**
   Although `/terms` is omitted from the top navigation bar, it is listed in `sitemap.xml` and serves HTTP `200` (`evidence/2026-12-14/terms-snapshot.txt`) with the following explicit statements:
   - *"This independent campaign site is being prepared for public use. **The petition is currently closed and this draft does not authorize signature collection.**"*
   - *"The organizer must approve campaign content, privacy terms, signature recipient, delivery process, and retention before the petition can open. **The campaign remains in draft until those requirements are met.**"*
   - *"Draft terms awaiting organizer and legal review."*

3. **Unverifiable Data Controller Identity (`/api/public/content` & `/privacy`):**
   - **Organizer:** Listed only by three-letter initials: **`DPM`**.
   - **Designated Privacy Representative:** **`Spears Media`**.
   - **Privacy Contact Email:** **`newsph2000@gmail.com`** (a generic consumer Gmail address rather than an organizational domain or registered Data Protection Officer contact).
   - **Delivery Method:** States verified records will be submitted to the Senate of the Philippines *"by postal mail."*

---

### Pillar 4: Signing Flow, Anti-Abuse & Auditability Limits

Inspecting `25c8mg0dgnhaj.js` (modules `66807`, `89972`) and `2l30_gk3ujz_y.js` (module `251`) shows how participation is measured and verified:

- **Email Inbox Verification Only:** `POST /api/signatures/start` accepts `{ fullName, email, region, provinceCode, regionMethod, language, consent, consentVersion, eligibilityAttested, turnstileToken }` and dispatches an email confirmation link (`/signature/confirm`). As `/terms` and the site's own FAQ explicitly state: *"Email confirmation verifies control of an email inbox. It does not verify legal identity or voter registration."* One person controlling multiple email addresses (or `+` aliases if un-normalized server-side) can confirm multiple entries.
- **Pre-Form Click Beacon:** Clicking `"YES, CONVICT"` anywhere in the header or homepage triggers `fetch("/api/public/petition-click", { method: "POST", keepalive: true })` **before** the visitor opens `/petition/sign` or submits an email.
- **No Public Auditability:** There is no public cryptographic commitment/hash log, no open methodology explaining the origin or deduplication of the `~24.895M` organizer-reported baseline, and no third-party audit report.

---

## Methodology, Scope & Ethics Notice

All findings in this repository were obtained using **100% passive, read-only inspection** of publicly accessible resources:

- **Public pages:** `/`, `/petition`, `/petition/sign`, `/letter`, `/privacy`, `/privacy/request`, `/terms`, `robots.txt`, and `sitemap.xml`.
- **Public GET APIs** invoked automatically by every visitor's browser: `/api/public/stats`, `/api/public/reported-signup-total`, `/api/public/settings`, and `/api/public/content`.
- **Public static client JavaScript chunks** under `/_next/static/immutable/chunks/`.
- **Public infrastructure records:** DNS (`dig`), Verisign WHOIS, GoDaddy RDAP, and TLS handshake (`openssl s_client`).

**What was NOT done:**
- Zero forms were submitted (`/api/signatures/start`, `/api/privacy/request`, `/api/privacy/verify`).
- Zero synthetic or test signatures were generated.
- Zero private or administrative routes (`/admin`, `/api/*` beyond public GET endpoints) were probed or brute-forced.
- Zero security controls, rate limits, or Turnstile checks were bypassed.

Full third-party minified JavaScript files are **not** redistributed in this repository; only minimal verbatim excerpts and SHA-256 hashes are archived for reproducibility.

---

## Repository Contents & Evidence Archive Index

- [`scripts/verify.py`](scripts/verify.py) — Zero-dependency Python 3 read-only verification tool (`--json`, `--save <dir>`).
- [`assets/counter-composition.svg`](assets/counter-composition.svg) — Proportional breakdown chart (`24.895M` baseline vs. `7,941` online DB records).
- [`assets/regional-breakdown.svg`](assets/regional-breakdown.svg) — Regional card comparison chart (hardcoded offsets vs. `/api/public/stats`).
- [`docs/`](docs/) — Self-contained GitHub Pages web reader (`index.html`, `styles.css`, `og-card.png`, `assets/`).
- [`evidence/2026-12-14/`](evidence/2026-12-14/):
  - [`verification-output.json`](evidence/2026-12-14/verification-output.json) — Complete structured verification output from `verify.py`.
  - [`api-stats.json`](evidence/2026-12-14/api-stats.json) — Raw response from `GET /api/public/stats`.
  - [`api-reported-signup-total.json`](evidence/2026-12-14/api-reported-signup-total.json) — Raw response from `GET /api/public/reported-signup-total`.
  - [`api-settings.json`](evidence/2026-12-14/api-settings.json) — Raw response from `GET /api/public/settings`.
  - [`api-content.json`](evidence/2026-12-14/api-content.json) — Raw response from `GET /api/public/content`.
  - [`js-excerpts.md`](evidence/2026-12-14/js-excerpts.md) — Minimal verbatim JS excerpts with chunk SHA-256 checksums.
  - [`terms-snapshot.txt`](evidence/2026-12-14/terms-snapshot.txt) — Visible text captured from `/terms`.
  - [`http-headers.txt`](evidence/2026-12-14/http-headers.txt) — HTTP headers, redirects, `robots.txt`, and TLS certificate details.
  - [`dns-rdap.txt`](evidence/2026-12-14/dns-rdap.txt) — DNS records, WHOIS, and GoDaddy RDAP output.
  - [`chunk-hashes.txt`](evidence/2026-12-14/chunk-hashes.txt) — SHA-256 hashes of all 9 homepage JS chunks.
  - [`SHA256SUMS.txt`](evidence/2026-12-14/SHA256SUMS.txt) — Verification manifest for the entire evidence directory.
- Licenses: [`LICENSE-CODE`](LICENSE-CODE) (MIT for scripts/code) · [`LICENSE-REPORT`](LICENSE-REPORT) (CC-BY-4.0 for report, diagrams, and documentation).
