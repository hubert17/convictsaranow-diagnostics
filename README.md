# `convictsaranow.com` — Read-Only Technical Diagnostics & Verification

**Independent code, public API, security, and data-integrity inspection of `https://convictsaranow.com/`**

- **Live Snapshot Captured:** `2026-12-14T12:25:20Z` (UTC) / `20:25 PHT`
- **Public Explainer (GitHub Pages):** [`https://hubert17.github.io/convictsaranow-diagnostics/`](https://hubert17.github.io/convictsaranow-diagnostics/)
- **Reproducible Verifier:** [`scripts/verify.py`](scripts/verify.py) (zero third-party dependencies, Python 3 stdlib, strictly read-only)
- **Archived Evidence:** [`evidence/2026-12-14/`](evidence/2026-12-14/) (raw API responses, headers, DNS/RDAP, `/terms` snapshot, JS excerpts, SHA-256 checksums)

> **Diagnostics Index:** [`convictsaranow.com` Report](README.md) · [`impeachsaraduterte.com` Report](IMPEACHSARADUTERTE.md) · [`tapangatmalasakit.org` Report](TAPANGATMALASAKIT.md) · **Public Explainer Tabs:** [`convictsaranow.com`](https://hubert17.github.io/convictsaranow-diagnostics/) | [`impeachsaraduterte.com`](https://hubert17.github.io/convictsaranow-diagnostics/impeachsaraduterte/) | [`tapangatmalasakit.org`](https://hubert17.github.io/convictsaranow-diagnostics/tapangatmalasakit/)

---

## Plain-Language Summary (For Everyday Readers)

When you visit `https://convictsaranow.com/` in English, the main page displays a prominent counter labeled **"Total Verified Signatures"** showing nearly **24.9 million** (`24,902,994` at the time of capture).

A direct check of the website's own public code and public database endpoints establishes four concrete facts:

| What Visitors See vs. What the Public API Reports | Dec 14, 2026 Snapshot (`12:25:20Z`) |
|---|---:|
| **Headline Counter on English Homepage** (`/api/public/reported-signup-total`) | **`24,902,994`** |
| **API-Reported Email-Confirmed Online Registrations** (`/api/public/stats`) | **`7,941`** (`0.0319%`) |
| **Unexplained Organizer-Reported Baseline** | **`24,895,053`** (`99.9681%`) |

1. **99.97% of the 24.9M figure is not from online registrations on the site.** At capture time, the website's own live statistics API (`/api/public/stats`) reported **7,941** email-confirmed online registrations across Luzon (`5,358`), Visayas (`907`), Mindanao (`395`), and Overseas (`1,281`). Even those `7,941` entries reflect inbox confirmation only—not independently verified identities or eligible voters. The remaining **24,895,053** comes from an unexplained, organizer-reported baseline (including hardcoded starting offsets embedded in the frontend JavaScript) for which no independently verifiable supporting records are provided.
2. **The website's own Tagalog text contradicts the English label.** In the exact same production JavaScript file, the English label reads `"Total Verified Signatures"`, whereas the Tagalog label reads `"Tala ng tagapag-organisa + mga nagpatala online"` (*"Organizer's tally + online registrants"*) and `"Manu-manong bilang na iniulat ng tagapag-organisa"` (*"Manual count reported by the organizer"*). A petition can legitimately combine offline tallies with online registrations if methodology and categories are clearly disclosed, but English visitors are not told that 99.97% of the displayed figure is an unverified organizer-reported baseline.
3. **No malware or credential-stealing behavior was observed during this read-only inspection** (though this is not a comprehensive security audit). The site runs a modern Next.js application on Vercel with HTTPS, strict Content-Security-Policy headers, Cloudflare Turnstile, and no visible advertising trackers.
4. **Governance and privacy compliance questions exist around personal data collection.** The signing form is open (`"status": "open"`, `"launchReady": true`) and collects full names, email addresses, regions, and political-opinion consent, while the site's own `/terms` page still states: *"The petition is currently closed and this draft does not authorize signature collection."* Combined with an organizer identified only as `"DPM"`, a free Gmail privacy contact (`newsph2000@gmail.com`), and an anonymous domain registered 3 days earlier (`2026-12-11`), this raises legitimate questions under Philippine RA 10173 for the National Privacy Commission (NPC) to assess.

![Composition of displayed signature total showing 99.9681% unexplained organizer-reported baseline vs 0.0319% API-reported email-confirmed online registrations](assets/counter-composition.svg)

---

## What This Audit Proves vs. What It Does Not Claim

| What Is Technically Proven (`evidence/2026-12-14/`) | What This Audit Does Not Claim |
|---|---|
| `99.9681%` (`24,895,053`) of the `24,902,994` headline counter is an unexplained baseline—including `24,893,556` in hardcoded regional offsets embedded directly in frontend JavaScript—without independently verifiable supporting records. | It does **not** prove how the organizer originally obtained or compiled the `~24.895M` baseline (offline tally, prior estimate, or invented figure) or prove fraudulent intent. |
| Only `7,941` (`0.0319%`) entries were reported as email-confirmed online registrations by `/api/public/stats` at `2026-12-14T12:25:06Z` (and counts fluctuate slightly over time, so snapshot timestamps matter). | It does **not** claim those `7,941` API-reported entries represent `7,941` distinct human beings, legally verified identities, or registered Filipino voters—email confirmation verifies inbox control only. |
| The English homepage presents `"Total Verified Signatures"` while the Tagalog dictionary in the same file explicitly describes `"Organizer's tally + online registrants"`, and `/terms` states signature collection is closed/unauthorized while the live form is open. | It does **not** make a legal ruling on whether RA 10173 has been violated—formal legal determinations belong to the National Privacy Commission (NPC). |
| No malware or credential-stealing behavior was observed in the public client code and public GET endpoints inspected. | It is **not** a comprehensive penetration test or server-side security audit of the backend database or hosting environment. |

---

## Verify It Yourself in 5 Seconds

Every finding in this report comes from public endpoints and static files that any visitor's browser downloads automatically when visiting `convictsaranow.com`. Because live counts change continuously, note the UTC timestamp when running checks.

### Option A: Two `curl` commands (Mac / Linux / Git Bash)

```bash
# 1. Headline counter displayed on the homepage:
curl -s https://convictsaranow.com/api/public/reported-signup-total && echo ""

# 2. API-reported email-confirmed online registrations by region:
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
    S["GET /api/public/stats<br/>LUZON: 5,358 | VISAYAS: 907<br/>MINDANAO: 395 | OVERSEAS: 1,281<br/>API-Reported Online Sum = 7,941"]
  end

  R --> M --> H["Homepage (/) & /petition Headline<br/>24,902,994"]
  L --> H
  S -->|"K(region, apiConfirmed)"| Reg["/petition Regional Cards<br/>Sum = 24,901,497 (Gap: 1,497)"]
  C -->|"offset + apiConfirmed"| Reg
```

#### 1.2 Hardcoded Client-Side Regional Constants (`1qeud3r8ch41g.js`, Module `36236`)

In `/_next/static/immutable/chunks/1qeud3r8ch41g.js` (SHA-256: `084a5f94cd47acb605a19f2cf3c5c2dd4e9ad2c9ed1726c76bff061854b2552b`), the regional counters on `/petition` are computed client-side using static constants embedded directly in the JavaScript bundle:

```js
let b=new Intl.NumberFormat("en-PH").format,c={LUZON:{total:0xe1713b,confirmed:3790},VISAYAS:{total:6034585,confirmed:646},MINDANAO:{total:3442256,confirmed:269},OVERSEAS:{total:647809,confirmed:976}};a.s(["K",0,function(a,b){let d=c[a];return d.total+(b??d.confirmed)-d.confirmed},"L",0,b,"a",0,5e3],36236);
```

Notice `0xe1713b` in hex equals `14,774,587` in decimal. For any region, the formula `d.total + (b ?? d.confirmed) - d.confirmed` simplifies to `(constant offset) + (API-reported email-confirmed count)`:

| Region | Hardcoded `total` | Hardcoded `confirmed` Snapshot | Constant Offset (`total - confirmed`) | API-Reported Online (`/api/public/stats`, `12:25:06Z`) | Rendered `/petition` Card Value |
|---|---:|---:|---:|---:|---:|
| **Luzon** | `14,774,587` (`0xe1713b`) | `3,790` | `14,770,797` | `5,358` | `14,776,155` |
| **Visayas** | `6,034,585` | `646` | `6,033,939` | `907` | `6,034,846` |
| **Mindanao** | `3,442,256` | `269` | `3,441,987` | `395` | `3,442,382` |
| **Overseas** | `647,809` | `976` | `646,833` | `1,281` | `648,114` |
| **Total** | **`24,899,237`** | **`5,681`** | **`24,893,556`** | **`7,941`** | **`24,901,497`** |

![Regional breakdown comparing hardcoded client JS offsets against API-reported email-confirmed online registrations](assets/regional-breakdown.svg)

#### 1.3 Unexplained Gap Between Headline Total and Regional Sum + Monotonic Clamping

- At `2026-12-14T12:25:20Z`, `/api/public/reported-signup-total` returned **`24,902,994`**, while the sum of the 4 regional cards rendered right below it on `/petition` was **`24,901,497`** — leaving an unexplained **`1,497` discrepancy** between the two totals on the same page.
- During an earlier 38-second observation window (`12:11:10Z` to `12:11:48Z`), the headline total incremented from `24,902,757` to `24,902,761` (`+4`) while `/api/public/stats` incremented from `7,810` to `7,815` (`+5`), and the gap stood at `1,390`–`1,391`. Over the subsequent ~14 minutes (`12:11Z` → `12:25Z`), the gap widened from `1,390` to `1,497`, showing that the server-side baseline behind `reported-signup-total` and the client-side hardcoded regional offsets are not reconciled from a single source.
- Furthermore, the site provides no independently verifiable provenance demonstrating that the `~24.895M` organizer-reported baseline corresponds to unique, eligible Filipino voters.
- Additionally, module `42968` wraps the polled value in `Math.max(a, c?.total ?? a)`, where `a` is the server-rendered `initialTotal`. Consequently, even if the backend figure dropped, the client UI cannot display a lower number during an active browser session.

#### 1.4 English vs. Tagalog Label Contradiction (`1qeud3r8ch41g.js`, Module `32091`)

The exact same homepage counter component renders materially different descriptions depending on the selected language:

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
- A petition can legitimately combine offline tallies with online registrations if methodology and categories are clearly disclosed. Here, however, the default English homepage (`/`), surfaces both `tally` and `combined` as **`Total Verified Signatures`** alongside a green **`Live Count`** badge, with no inline disclosure explaining that `99.9681%` is an organizer-reported baseline without publicly verifiable records.

#### 1.5 Independent Corroboration & Redeploy Timeline (5:53 PM → 7:46 PM → 8:25 PM PHT)

Comparing an earlier independent snapshot published by **Art Samaniego Jr.** (following **Japz Divino**'s lead) at **December 14, 2026, 5:53 PM PHT** against our archived **8:25 PM PHT** (`12:25:20Z`) capture demonstrates how the displayed regional totals increased between the two times:

1. **5:53 PM PHT (Independent Snapshot):** Publicly reported the identical `confirmed` anchor constants (`3,790` / `646` / `269` / `976` = `5,681`), `6,749` API email confirmations (`4,532` / `760` / `335` / `1,122`), and hardcoded regional `total` constants summing to `22,844,893`.
2. **7:46:49 PM PHT (`11:46:49 GMT`):** Static asset response headers archived in [`evidence/2026-12-14/http-headers.txt`](evidence/2026-12-14/http-headers.txt) record `last-modified: Mon, 14 Dec 2026 11:46:49 GMT` on Vercel.
3. **8:25 PM PHT (Archived Snapshot):** API email confirmations grew by `+1,192` (`6,749` → `7,941`), while the hardcoded regional `total` constants in the redeployed client bundle jumped by **`+2,054,344`** (`22,844,893` → `24,899,237`)—including `+904,265` in Mindanao alone, where API email confirmations rose by `+60`—while the `confirmed` anchor (`5,681`) remained unchanged:

| Region | Hardcoded `confirmed` Anchor | Hardcoded `total` (`5:53 PM PHT`) | Hardcoded `total` (`8:25 PM PHT`) | Hardcoded Jump (+2.5 hrs) | API Email Confirmations (`5:53 PM` → `8:25 PM`) |
|---|---:|---:|---:|---:|---:|
| **Luzon** | `3,790` (unchanged) | `13,958,952` | `14,774,587` | **`+815,635`** | `4,532` → `5,358` (`+826`) |
| **Visayas** | `646` (unchanged) | `5,711,224` | `6,034,585` | **`+323,361`** | `760` → `907` (`+147`) |
| **Mindanao** | `269` (unchanged) | `2,537,991` | `3,442,256` | **`+904,265`** | `335` → `395` (`+60`) |
| **Overseas** | `976` (unchanged) | `636,726` | `647,809` | **`+11,083`** | `1,122` → `1,281` (`+159`) |
| **Total** | **`5,681` (unchanged)** | **`22,844,893`** | **`24,899,237`** | **`+2,054,344`** | **`6,749` → `7,941` (`+1,192`)** |

This establishes that the `+2,054,344` increase came from updated hardcoded constants in a new frontend deployment rather than organic growth in `/api/public/stats` (`+1,192`), without making claims about off-platform provenance or operator intent.

---

### Pillar 2: Infrastructure, Stack & Security Posture (Read-Only Observations)

From a passive, read-only inspection of public responses and client code, no malware or credential-stealing behavior was observed. Note that this passive client-side inspection is **not** a comprehensive security audit or penetration test.

| Component | Observed Evidence | Assessment |
|---|---|---|
| **Web Stack & Hosting** | Next.js App Router + Turbopack on Vercel (`216.150.1.1`, `sin1` → `iad1` edge/origin); Let's Encrypt TLS (`YE1`, valid `2026-12-12` to `2027-03-12`). | Modern production framework and valid TLS setup. |
| **HTTP Security Headers** | `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, strict `Content-Security-Policy` (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`, third-party origins restricted to `https://challenges.cloudflare.com`). | Strong client-side HTTP hardening (standard Next.js caveat: `'unsafe-inline'` in `script-src` / `style-src`). |
| **Client Privacy & Trackers** | No visible third-party analytics or ad trackers in CSP or client chunks. Privacy verification token is read from `window.location.hash` (`#token`), avoiding HTTP `Referer` or server URL log leakage. | Clean client-side telemetry hygiene in the inspected bundles. |
| **Bot Mitigation** | Cloudflare Turnstile explicit widget (`sitekey: 0x4AAAAAAGsNaWvgBKsWruUa`) on both `/petition/sign` and `/privacy/request`. | Standard protection against automated form spam. |
| **Domain Age & Provenance** | Registered **`2026-12-11T16:46:49Z`** at GoDaddy; registrant masked via **Domains By Proxy, LLC** (`ns53/54.domaincontrol.com`); **DNSSEC unsigned**. | Low institutional provenance: 3-day-old domain at capture with WHOIS privacy proxy. |
| **Email DNS Authentication** | Apex `convictsaranow.com` has **no `MX` record** and **no `SPF` (`TXT`) record**; only a default GoDaddy `_dmarc` record (`v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;`). | Incomplete apex email DNS authentication; transactional mail must originate from a separate/subdomain sender. |
| **Subdomain & Route Hygiene** | `https://www.convictsaranow.com/` returns `307` temporary redirect instead of `301`/`308` (though `http://` apex returns `308`). `/about` returns `404`. | Minor routing inconsistency. |

---

### Pillar 3: Privacy Governance (PH RA 10173) & Draft `/terms` Contradiction

Under the Philippine **Data Privacy Act of 2012 (RA 10173)**, political opinions and affiliations are classified as **Sensitive Personal Information** (Section 13 generally restricts processing unless specific legal conditions, such as informed prior consent, are satisfied). While formal legal determinations belong to the **National Privacy Commission (NPC)**, three observed facts raise legitimate compliance questions regarding lawful processing, transparency, informed consent, and accountability:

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

- **Email Inbox Verification Only (Not Identity or Voter Verification):** `POST /api/signatures/start` accepts `{ fullName, email, region, provinceCode, regionMethod, language, consent, consentVersion, eligibilityAttested, turnstileToken }` and dispatches an email confirmation link (`/signature/confirm`). As `/terms` and the site's own FAQ acknowledge: *"Email confirmation verifies control of an email inbox. It does not verify legal identity or voter registration."* Accordingly, the `7,941` API-reported entries represent email-confirmed registrations—not proven distinct individuals or eligible Filipino voters.
- **Pre-Form Click Beacon:** Clicking `"YES, CONVICT"` anywhere in the header or homepage triggers `fetch("/api/public/petition-click", { method: "POST", keepalive: true })` **before** the visitor opens `/petition/sign` or submits an email.
- **No Public Auditability:** There is no public cryptographic commitment/hash log, no open methodology explaining the origin, eligibility, or deduplication of the `~24.895M` organizer-reported baseline, and no independent audit report.

---

## Side-by-Side Comparison: Three Audited Campaign Websites

All three sites were inspected on December 14, 2026 using strictly read-only methods (see [`IMPEACHSARADUTERTE.md`](IMPEACHSARADUTERTE.md) and [`TAPANGATMALASAKIT.md`](TAPANGATMALASAKIT.md) for full primary evidence):

| Technical Dimension | `convictsaranow.com` (`12:25Z`) | `impeachsaraduterte.com` (`14:18Z`) | `tapangatmalasakit.org` (`14:52Z`) |
|---|---|---|---|
| **Domain Age & Registrar** | `2026-12-11` (3 days) · `.com` GoDaddy / Proxy | `2026-05-10` (~7 mos) · `.com` GoDaddy / Proxy | `2026-12-10` (4 days) · `.org` (open TLD, Cloudflare / Redacted) |
| **Hosting & Stack** | Next.js App Router on Vercel | PHP `8.3.37` / LiteSpeed + Cloudflare Gate | Cloudflare SPA/Worker + Supabase |
| **Displayed Headline Total** | `24,902,994` (`"Total Verified Signatures"`) | `18,063,530` (`"Total Verified Signatures"`, `36.13×` goal) | `311,389` (**petition email drafts prepared**; `mailto:` opens) |
| **Hardcoded Client Offsets** | **Yes** (`24,893,556` in JS; `1,497` gap) | **No** (`82` prov. + NCR in API sum to total) | **No** (live Supabase RPCs; `#s-how` disclosed) |
| **Counter Auditability** | `7,941` online confirmations (`0.0319%`); `99.97%` baseline | Opaque API aggregates (equals `60.15%` of Cavite voters) | Discloses `"We cannot see the Send button"`; telemetry RPCs lack visible Turnstile |
| **Email Confirmation / Delivery** | Inbox link (`/signature/confirm`) | **None** (`0` inbox/ID checks; instant count) | Sent from user's own `mailto:` app (`4/24` senators `email: null`) |
| **Privacy / Terms Governance** | Has `/terms`, but says `"closed draft"`; `"DPM"` / Gmail | **None**; dismiss-only `"I Agree"`; Gmail contact | No direct name/email by default (pseudonymous telemetry); `#s-privacy` + `#leaveForm`; no identifiable PIC / DPO contact |
| **Security & DNS Hardening** | CSP + HSTS; unsigned DNSSEC; no MX/SPF | **Missing** CSP & HSTS in observed responses; DMARC `p=none`; unsigned DNSSEC | **DNSSEC signed**, DMARC `p=reject`, hash-pinned CSP; **non-browser `http://` returned `200`** |
| **Principal Technical Concern** | Misleading EN label on `99.97%` hardcoded/organizer baseline | Unsubstantiated `"verified"` claim with zero client inbox/ID checks | Unverifiable `mailto:` send/delivery + non-browser `http://` `200` + missing PIC/DPO contact |

---

## Methodology, Scope & Ethics Notice

All findings in this repository were obtained using **100% passive, read-only inspection** of publicly accessible resources:

- **Public pages:** `/`, `/petition`, `/petition/sign`, `/letter`, `/privacy`, `/privacy/request`, `/terms`, `robots.txt`, and `sitemap.xml`.
- **Public GET APIs** invoked automatically by every visitor's browser: `/api/public/stats`, `/api/public/reported-signup-total`, `/api/public/settings`, and `/api/public/content`.
- **Public static client JavaScript chunks** under `/_next/static/immutable/chunks/`.
- **Public infrastructure records:** DNS (`dig`), Verisign WHOIS, GoDaddy RDAP, and TLS handshake (`openssl s_client`).

**What was NOT done:**
- Zero forms were submitted (`/api/signatures/start`, `/api/privacy/request`, `/api/privacy/verify`).
- Zero synthetic or test registrations were generated.
- Zero private or administrative routes (`/admin`, `/api/*` beyond public GET endpoints) were probed or brute-forced.
- Zero security controls, rate limits, or Turnstile checks were bypassed.

Full third-party minified JavaScript files are **not** redistributed in this repository; only minimal verbatim excerpts and SHA-256 hashes are archived for independent verification.

---

## Repository Contents & Evidence Archive Index

- [`scripts/verify.py`](scripts/verify.py) — Zero-dependency Python 3 read-only verification tool (`--json`, `--save <dir>`) for `convictsaranow.com`.
- [`scripts/verify_impeach.py`](scripts/verify_impeach.py) — Zero-dependency Python 3 read-only verifier (passive RDAP/HTTP + `--har` offline audit) for `impeachsaraduterte.com`.
- [`scripts/verify_tapang.py`](scripts/verify_tapang.py) — Zero-dependency Python 3 read-only verifier for `tapangatmalasakit.org`.
- [`IMPEACHSARADUTERTE.md`](IMPEACHSARADUTERTE.md) — Full technical diagnostics report for `impeachsaraduterte.com` (`evidence/impeachsaraduterte/2026-12-14/`).
- [`TAPANGATMALASAKIT.md`](TAPANGATMALASAKIT.md) — Full technical diagnostics report for `tapangatmalasakit.org` (`evidence/tapangatmalasakit/2026-12-14/`).
- [`assets/counter-composition.svg`](assets/counter-composition.svg) — Proportional breakdown chart (`24.895M` organizer-reported baseline vs. `7,941` API-reported email-confirmed online registrations).
- [`assets/regional-breakdown.svg`](assets/regional-breakdown.svg) — Regional card comparison chart (hardcoded offsets vs. `/api/public/stats`).
- [`assets/impeach-scale-comparison.svg`](assets/impeach-scale-comparison.svg) — Demographic scale chart for `impeachsaraduterte.com` vs. COMELEC May 2025 registered voters.
- [`assets/tapang-metrics-breakdown.svg`](assets/tapang-metrics-breakdown.svg) — Public metrics & geographic placement breakdown chart for `tapangatmalasakit.org`.
- [`docs/`](docs/) — Self-contained three-tab GitHub Pages web explainer (`index.html`, `impeachsaraduterte/index.html`, `tapangatmalasakit/index.html`, `styles.css`, `app.js`, OG cards, `assets/`).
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
