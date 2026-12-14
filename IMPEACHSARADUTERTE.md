# `impeachsaraduterte.com` — Read-Only Technical Diagnostics & Verification

**Independent code, public API, security, and data-integrity inspection of `https://impeachsaraduterte.com/`**

> **Diagnostics Index:** [`convictsaranow.com` Report](README.md) · [`impeachsaraduterte.com` Report](IMPEACHSARADUTERTE.md) · [`tapangatmalasakit.org` Report](TAPANGATMALASAKIT.md) · **Public Explainer Tabs:** [`convictsaranow.com`](https://hubert17.github.io/convictsaranow-diagnostics/) | [`impeachsaraduterte.com`](https://hubert17.github.io/convictsaranow-diagnostics/impeachsaraduterte/) | [`tapangatmalasakit.org`](https://hubert17.github.io/convictsaranow-diagnostics/tapangatmalasakit/)

- **Browser Snapshot Captured:** `2026-12-14T14:18:45Z` (UTC) / `22:18 PHT` (via sanitized browser HAR; direct non-browser requests encounter Cloudflare Managed Challenge `HTTP 403`)
- **Public Explainer (GitHub Pages):** [`https://hubert17.github.io/convictsaranow-diagnostics/impeachsaraduterte/`](https://hubert17.github.io/convictsaranow-diagnostics/impeachsaraduterte/)
- **Reproducible Verifier:** [`scripts/verify_impeach.py`](scripts/verify_impeach.py) (zero third-party dependencies, Python 3 stdlib, strictly read-only, supports `--har <file>`)
- **Archived Evidence:** [`evidence/impeachsaraduterte/2026-12-14/`](evidence/impeachsaraduterte/2026-12-14/) (sanitized `/api/counter.php` snapshot, DNS/RDAP, HTTP headers, minimal verbatim code excerpts, SHA-256 checksums)

---

## Plain-Language Summary (For Everyday Readers)

When you visit `https://impeachsaraduterte.com/`, the page displays a prominent green counter labeled **"Total Verified Signatures"** showing **18,063,530** at capture (`10:18 PM PHT`, Dec 14, 2026 — `36.13×` its own `500,000` campaign goal) and states: *"Our system captures your IP Address, digital fingerprint as part of the signature validation process. All signatures are vetted and performed by an actual human being."*

A read-only inspection of the website's own HTML, JavaScript, `/api/counter.php` feed, and public registration records establishes four concrete facts:

| What the Site Claims vs. What Its Public Code Shows | Dec 14, 2026 Snapshot (`14:18:45Z` / `22:18 PHT`) |
|---|---|
| **Headline Counter** (`/api/counter.php`, `"Total Verified Signatures"`) | **`18,063,530`** (`36.13×` the `500,000` `GOAL` constant) |
| **Email Confirmation / Inbox / Voter ID Steps in Client Code** | **`0`** (counted immediately on `POST /api/sign.php` submit) |
| **Client-Side `"digital fingerprint"` Payload Sent to API** | **None** (`{email, province, turnstileToken, clientTimestamp}`) |
| **Standalone Privacy Policy / Terms / About Pages** | **None** (single-page PHP app; Gmail contact `juanlunacebu@gmail.com`) |

1. **No email-inbox verification, voter check, or digital fingerprint payload in the public client workflow.** Signing asks only for an email address (checked with a basic format regex), a geographic entry from 83 options (`82` provinces plus `Metro Manila`/NCR, with no Overseas/OFW option), and a Cloudflare Turnstile token (paired with a honeypot field and a 3-second timer). Those visible controls are **anti-bot and basic abuse-prevention mechanisms**, not email ownership or voter-identity verification. `POST /api/sign.php` immediately returns updated counts and tells the visitor *"Your signature has been counted"* — with zero email-inbox confirmation link, OTP, or voter ID check, and zero client-side `"digital fingerprint"` field transmitted in the JSON payload (though the private PHP backend still receives the visitor's HTTP IP/headers and cannot be inspected).
2. **A public counter API (`/api/counter.php`) does exist behind Cloudflare's browser gate, and its claimed figures are equivalent to unusually high shares of official voter rolls.** Unlike `convictsaranow.com`, `impeachsaraduterte.com` has **no hardcoded client-side offsets**, and all 83 geographic entries (`82` provinces + `Metro Manila`) sum to **`18,063,530`** with zero arithmetic gap. However, `/api/counter.php` exposes only opaque server-side aggregate totals with no underlying verifiable records—and those claimed submission totals are equivalent to **`26.40%`** of all COMELEC May 2025 registered voters nationwide, **`60.15%`** of Cavite's registered voters (`1,472,107`), **`58.60%`** of Batanes's registered voters (`8,002` — equal to **`42.26%`** of Batanes's total population including children), and **`51.96%`** of Metro Manila's registered voters (`3,930,103`).
3. **Transparency and potential privacy compliance concerns under Philippine RA 10173.** While RA 10173 does not mandate a specific URL named `/privacy`, it requires informed prior disclosure, valid consent for Sensitive Personal Information (Section 13), and accountability. Here, the single-page site has no standalone Privacy Policy, Terms of Service, or About page, lists no organization or public Data Protection Officer name (relying on a generic Gmail address `juanlunacebu@gmail.com`, obfuscated in HTML via Cloudflare Email Protection yet exposed in plaintext inside `lockFormIfSigned()`), and its `"I Agree"` button on `#privacyNotice` only dismisses the banner (`style.display='none'`) without recording or transmitting consent. These are transparency and potential compliance issues for the National Privacy Commission (NPC) to assess—not independently proven legal violations.
4. **No malware or third-party ad trackers were observed** in the captured page (though this passive review is not a server-side security audit). The site runs PHP `8.3.37` on LiteSpeed behind Cloudflare with Turnstile protection and XSS-safe DOM rendering for province counts, though observed HTTP responses behind Cloudflare omit `Content-Security-Policy` (CSP) and `Strict-Transport-Security` (HSTS) headers, and DNS has `p=none` DMARC and unsigned DNSSEC.

![Claimed signatures on impeachsaraduterte.com compared against official COMELEC May 2025 registered voters for Cavite, Batanes, Metro Manila, and Total Philippines](assets/impeach-scale-comparison.svg)

---

## What This Audit Proves vs. What It Does Not Claim

| What Is Technically Proven (`evidence/impeachsaraduterte/2026-12-14/`) | What This Audit Does Not Claim |
|---|---|
| `impeachsaraduterte.com` counts submissions synchronously via `POST /api/sign.php` with **zero email-inbox confirmation**, **zero voter/identity checks**, and **zero `"digital fingerprint"` fields** in the client JSON payload, despite claiming `"Total Verified Signatures"` and `"vetted"` human validation. | It does **not** claim what server-side logic `sign.php` or `counter.php` executes inside the private PHP backend (e.g., whether server-side IP/email deduplication or rate-limiting exists). |
| `/api/counter.php` returns `18,063,530` summed across 83 non-zero geographic entries (`82` provinces + `Metro Manila`/NCR; `0` gap, `36.13×` the `500,000` goal) — equivalent to `26.40%` of COMELEC May 2025 registered voters nationwide and `52%`–`60%` of registered voters in Metro Manila, Batanes, and Cavite — with zero public verifiable records. | It does **not** prove server-side database fabrication or operator intent, nor prove that those exact shares of registered voters actually signed; without auditability, the `18.06M` claim remains **unverified**. |
| The site has no standalone Privacy/Terms/About pages, lists no organization or public DPO (only `juanlunacebu@gmail.com`), and its `"I Agree"` button merely sets `display='none'` without transmitting a consent flag. | It does **not** establish a formal legal violation of Philippine Data Privacy Act (**RA 10173**)—only potential compliance and transparency concerns for the **National Privacy Commission (NPC)** to decide. |
| No malware, credential-stealing scripts, or third-party ad trackers were observed in the captured browser session, while observed HTTP responses behind Cloudflare omit CSP and HSTS headers. | It is **not** a penetration test or server-side security audit of the PHP hosting environment, nor does it directly inspect origin headers bypassing Cloudflare. |

---

## Verify It Yourself

Because `impeachsaraduterte.com` sits behind a Cloudflare Managed Challenge (`HTTP 403`, `cf-mitigated: challenge`) for non-browser CLI tools, automated scripts cannot fetch the HTML or `/api/counter.php` directly without a normal browser session. You can verify both layers yourself without bypassing any security gate:

### Option A: Zero-Dependency Python Verifier (`scripts/verify_impeach.py`)

```bash
# 1. Live passive checks only (RDAP registration + non-browser Cloudflare gate check):
python3 scripts/verify_impeach.py

# 2. Full offline audit using a browser-exported HAR (with content):
python3 scripts/verify_impeach.py --har /path/to/impeachsaraduterte.com.har

# 3. JSON output:
python3 scripts/verify_impeach.py --har /path/to/impeachsaraduterte.com.har --json
```

### Option B: Check Directly in Your Browser

1. Open `https://impeachsaraduterte.com/` in a normal browser and pass any Cloudflare check.
2. Open `https://impeachsaraduterte.com/api/counter.php` in the same browser tab to inspect the live JSON count and all 83 geographic figures (`82` provinces + `Metro Manila`) directly.
3. Right-click → **View Page Source** (`Ctrl+U` / `Cmd+Option+U`) and inspect `notifySignEndpoint`, `markSigned`, `#privacyNotice`, and `lockFormIfSigned` in the inline `<script>`.

---

## Full Technical Forensic Audit

### Pillar 1: Counter Architecture, `/api/counter.php` & Official Demographic Scale

#### 1.1 Data-Flow Architecture

```mermaid
flowchart LR
  subgraph Browser["Visitor Browser (Single-Page HTML + Inline JS)"]
    Init["Initial Load + 5-Min Poll<br/>setInterval(fetchServerCount, 300000)<br/>const GOAL = 500000"]
    Form["#signatureForm<br/>Email regex + 83-province select<br/>Turnstile + 3s timer + honeypot"]
    Lock["Client Dedupe Only<br/>localStorage + 365d cookie<br/>sara_impeachment_signed"]
  end

  subgraph Edge["Cloudflare Edge (Managed Challenge Gate)"]
    CF["HTTP 403 cf-mitigated: challenge<br/>for non-browser clients"]
  end

  subgraph Origin["PHP 8.3.37 / LiteSpeed Backend"]
    CounterAPI["GET /api/counter.php?t=...<br/>count: 18,063,530<br/>82 prov. + NCR sum = 18,063,530 (0 gap)"]
    SignAPI["POST /api/sign.php<br/>{email, province, turnstileToken, clientTimestamp}<br/>Returns updated count immediately"]
  end

  Init -->|"GET (via browser session)"| CF --> CounterAPI
  CounterAPI -->|"animateCount + renderProvinceBreakdown"| Init
  Form -->|"POST (0 email confirmation steps)"| CF --> SignAPI
  SignAPI -->|"Synchronous count increment"| Init
  SignAPI --> Lock
```

#### 1.2 Public API Discovery & Arithmetic Check (`GET /api/counter.php`)

- **Clarifying prior commentary:** In his December 14, 2026 post (at ~9:52 PM PHT, when the site displayed `18,063,274`), **Art Samaniego Jr.** noted he had not identified a public API exposing records behind the 18M figure. From a browser session behind Cloudflare's challenge gate, `GET /api/counter.php?t=<timestamp>` **is** publicly readable and polled every 5 minutes (`300000` ms).
- **Exact geographic reconciliation:** Unlike `convictsaranow.com`, `impeachsaraduterte.com` contains **no hardcoded client-side regional offset constants**. At `2026-12-14T14:18:45Z` (`10:18 PM PHT`), `/api/counter.php` returned `count: 18063530` (`+256` over the `18,063,274` shown in the 9:52 PM PHT screenshot ~26 minutes earlier) and `provinces` across **83** geographic entries (`82` Philippine provinces plus `Metro Manila`/NCR):
  - **Sum of all 83 geographic entries:** `18,063,530` (**`0` gap** vs. `count`).
  - **Zero-count entries:** `0` (every single entry has at least `8,002` submissions).
  - **Lowest / Highest:** `Batanes` (`8,002`) / `Metro Manila` (`3,930,103`).
  - **Goal mismatch:** `const GOAL = 500000;` — the displayed `18,063,530` is **`36.13×`** (`3,612.71%`) of the campaign's `500,000` goal, pinning `#progressBar` at `100%`.
- **Opacity remains:** Although `counter.php` reconciles internally across provinces, it exposes only server-side aggregate integers—no anonymized records, verification timestamps, or public audit trail.

#### 1.3 Official Demographic Scale Context (PSA 2024 POPCEN & COMELEC May 2025)

Comparing the archived `/api/counter.php` figures (`2026-12-14T14:18:45Z`) against official **Philippine Statistics Authority (PSA) 2024 Census of Population** (Proclamation No. 973) and **COMELEC May 12, 2025 National & Local Elections** registered voter totals puts the claimed numbers in objective scale. Crucially, these ratios **do not prove that those exact percentages of registered voters signed**—without voter-ID checks, counts could include non-voters, multiple emails per person, repeat submissions, or automated traffic; rather, they show that the claimed submission counts are **equivalent to** these shares of the official voter rolls:

| Jurisdiction | Claimed Count (`/api/counter.php`) | COMELEC May 2025 Registered Voters | Equivalent % of Registered Voters | PSA 2024 Total Population | Equivalent % of Total Population |
|---|---:|---:|---:|---:|---:|
| **Cavite** | `1,472,107` | `2,447,362` | **`60.15%`** | `4,573,884` | **`32.19%`** |
| **Batanes** | `8,002` | `13,655` | **`58.60%`** | `18,937` | **`42.26%`** |
| **Metro Manila (NCR)** | `3,930,103` | `7,563,520` | **`51.96%`** | `14,001,751` | **`28.07%`** |
| **Total Philippines** | **`18,063,530`** | **`68,431,965`** | **`26.40%`** | **`112,729,484`** | **`16.02%`** |

*(For additional context, Art Samaniego Jr.'s Dec 14 post also noted the domain was registered in May 2026 and compared its early 7.8M four-day claim and global traffic rank against Inquirer.net; those traffic-rank comparisons are attributed to his Dec 14 post, while the domain registration date `2026-05-10` is independently confirmed by WHOIS/RDAP.)*

---

### Pillar 2: No Email or Voter Identity Verification in the Public Client Workflow

The homepage presents two strong validation claims to visitors:
- Banner heading: **`Total Verified Signatures`**
- Form fineprint: *"Our system captures your IP Address, digital fingerprint as part of the signature validation process. All signatures are vetted and performed by an actual human being."*

Inspecting the actual client-side signing implementation (`evidence/impeachsaraduterte/2026-12-14/code-excerpts.md`) shows that its visible protections primarily address **automated bot submissions** (Cloudflare Turnstile `0x4AAAAAADNHUfHcpNnE3dxY`, honeypot `#website`, and a 3-second timer) rather than establishing email ownership or voter identity, revealing four material gaps:

1. **Zero email-inbox confirmation or OTP:** `isValidEmail()` only checks syntax (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`). Unlike `convictsaranow.com` (which sends a confirmation link to `/signature/confirm`), `impeachsaraduterte.com` has **no inbox verification step** in client code.
2. **Synchronous counting on submit:** `notifySignEndpoint()` posts to `/api/sign.php`, immediately parses `data.count` / `data.provinces`, animates the counter, and shows: `"Thank you. Your signature has been counted and this browser is now marked as signed."` Unverified or typoed email addresses cannot be ruled out by the client before counting.
3. **No `"digital fingerprint"` field in the POST payload:** `notifySignEndpoint()` sends only:
   ```js
   JSON.stringify({
     email: emailValue,
     province: provinceValue,
     turnstileToken: turnstileToken,
     clientTimestamp: new Date().toISOString()
   })
   ```
   While Cloudflare Turnstile performs bot-challenge checks and the server still automatically receives the visitor's HTTP IP address and headers, **no client-side browser fingerprint hash/object is computed or transmitted**. Likewise, the `#website` honeypot and 3-second `formStartedAt` timer checked inside `passedBotHeuristics()` stay client-side and are not sent in the `POST /api/sign.php` payload (only `turnstileToken` is transmitted for server-side bot verification).
4. **Client-side duplicate lock is browser-local:** `hasSigned()` / `markSigned()` relies on `localStorage` (`sara_impeachment_signature_signed_v1`) and a 365-day cookie (`sara_impeachment_signed`). Also, `#province` offers only 83 domestic options (`82` provinces + `Metro Manila`)—there is no Overseas/OFW selection. (We cannot inspect the private PHP backend `sign.php` to verify whether any server-side IP/email validation or deduplication runs there.)

---

### Pillar 3: Privacy Governance (PH RA 10173) & Domain Provenance

Under the Philippine **Data Privacy Act of 2012 (RA 10173)**, political opinions and affiliations are **Sensitive Personal Information** (Section 3(l) / Section 13), requiring transparency, legitimate purpose, proportionality (Section 11), and specific prior consent or another lawful exception. Formal legal determinations belong exclusively to the **National Privacy Commission (NPC)**. The observations below represent **transparency and potential compliance concerns**, not independently proven legal violations:

1. **No Standalone Privacy Policy, Terms of Service, or About Page:** The site is a single-page application with zero links to `/privacy`, `/terms`, or `/about`, no named legal entity or organizer, and no publicly displayed Data Protection Officer (DPO). (While RA 10173 requires appropriate disclosure and accountability upon request rather than strictly a URL named `/privacy`, omitting an identifiable controller/DPO makes accountability difficult for data subjects.)
2. **Dismiss-Only `"I Agree"` Banner:** The fixed bottom `#privacyNotice` (`"Data Privacy Act Notice"`) states that *"By submitting or participating in this poll, you agree..."* (referring to the signature campaign as a *"poll"* and *"your vote"*). Clicking **`I Agree`** executes only:
   ```js
   document.getElementById('privacyNotice').style.display='none';
   ```
   It records no consent timestamp, sets no flag, sends no consent field to `/api/sign.php`, and does not block submission if ignored. (While clicking Submit could potentially constitute electronic consent *if* preceded by sufficient, specific, informed disclosure, a dismiss-only banner paired with an unidentifiable controller raises legitimate consent-sufficiency concerns.)
3. **Generic Gmail Privacy Contact + Inconsistent Obfuscation:** The notice directs data-privacy and deletion requests to a personal/free Gmail address (**`juanlunacebu@gmail.com`**). In HTML, it is protected by Cloudflare Email Protection (`data-cfemail="e9839c8887859c87888a8c8b9ca98e84888085c78a8684"`), yet the exact same email appears in **plaintext** inside `lockFormIfSigned()` in the inline `<script>`.
4. **Private WHOIS Registration (`2026-05-10`):** Registered **`2026-05-10T17:15:45Z`** (WHOIS; GoDaddy RDAP shows `2026-05-10T12:15:45Z`) via **GoDaddy.com, LLC**, with registrant masked by **Domains By Proxy, LLC**. Using standard WHOIS privacy and a Gmail contact is not proof of malicious intent, though it is a transparency concern for a national political petition.

---

### Pillar 4: Infrastructure, Stack & Security Posture (Read-Only Observations)

From passive infrastructure records and the sanitized browser capture, **no malware, credential-stealing scripts, or third-party ad/analytics trackers** were observed (external third-party origins are limited to Google Fonts `Inter` and Cloudflare Turnstile/Rocket Loader). Note that this is **not** a server-side penetration test or comprehensive security audit.

| Component | Observed Evidence | Assessment |
|---|---|---|
| **Web Stack & Hosting** | PHP **`8.3.37`** on **LiteSpeed** behind **Cloudflare** (`dora`/`tim.ns.cloudflare.com`); Let's Encrypt TLS (`YE2`, valid `2026-11-03` to `2027-02-01`, SAN `*.impeachsaraduterte.com`, `impeachsaraduterte.com`). | Standard shared-hosting PHP stack fronted by Cloudflare CDN/WAF. |
| **Bot Mitigation** | Cloudflare Managed Challenge on edge (`HTTP 403 cf-mitigated: challenge` for non-browser clients) + Turnstile widget (`0x4AAAAAADNHUfHcpNnE3dxY`) + honeypot `#website` + 3-second timer. | Strong edge bot gate; Turnstile protects form endpoint. |
| **HTTP Security Headers (Observed Responses)** | **Present:** `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy: camera=(), microphone=(), geolocation=()`. **Missing:** `Content-Security-Policy` (CSP) and `Strict-Transport-Security` (HSTS) on `/` and `/api/counter.php`. Also exposes `x-powered-by: PHP/8.3.37`. | Partial hardening; missing CSP & HSTS in observed responses behind Cloudflare (direct origin not probed). |
| **Client DOM & Share Safety** | `renderProvinceBreakdown()` builds DOM nodes with `textContent` (avoiding `innerHTML` XSS); `shareTo()` validates against `ALLOWED_SHARE_PLATFORMS` and opens popups with `noopener,noreferrer`. | Clean client-side DOM/XSS hygiene. |
| **Email & DNS Security** | MX `mx1/2/3-hosting.jellyfish.systems` (Namecheap hosting), SPF `include:spf.web-hosting.com ~all` (softfail), DMARC `"v=DMARC1; p=none;"` (monitor-only, no `rua`), **DNSSEC unsigned**, no `CAA` record. | Minimal email spoofing enforcement (`p=none`); unsigned DNSSEC. |

---

## Methodology, Scope & Ethics Notice

All findings were gathered using **100% passive, read-only methods**:
- **Public infrastructure records:** DNS (`dig`), Verisign WHOIS, GoDaddy RDAP, and TLS handshake (`openssl s_client`).
- **Non-bypassed HTTP checks:** Confirmed `HTTP 403` (`cf-mitigated: challenge`) on direct CLI requests without attempting any challenge bypass or direct-to-origin IP probing.
- **Sanitized user browser HAR capture (`2026-12-14T14:18:45Z`):** Analyzed `/` HTML, inline JS, and `/api/counter.php` captured during a normal human browser visit. All cookies and session tokens (`cf_clearance`, `Set-Cookie`, `Cookie`) were stripped prior to archiving.

**What was NOT done:**
- Zero forms were submitted to `/api/sign.php`.
- Zero Cloudflare challenges were bypassed and zero origin IPs were probed.
- Zero private/admin endpoints were tested or brute-forced.
- The raw `.har` file and full third-party HTML page are **not** committed to this repository.

---

## Evidence Archive Index (`evidence/impeachsaraduterte/2026-12-14/`)

- [`scripts/verify_impeach.py`](scripts/verify_impeach.py) — Zero-dependency Python 3 verifier (passive RDAP/HTTP + `--har` offline audit).
- [`assets/impeach-scale-comparison.svg`](assets/impeach-scale-comparison.svg) — Demographic scale chart vs. COMELEC May 2025 registered voters.
- [`evidence/impeachsaraduterte/2026-12-14/api-counter.json`](evidence/impeachsaraduterte/2026-12-14/api-counter.json) — Raw response from `GET /api/counter.php`.
- [`evidence/impeachsaraduterte/2026-12-14/verification-output.json`](evidence/impeachsaraduterte/2026-12-14/verification-output.json) — Structured verification output from `verify_impeach.py`.
- [`evidence/impeachsaraduterte/2026-12-14/code-excerpts.md`](evidence/impeachsaraduterte/2026-12-14/code-excerpts.md) — Minimal verbatim excerpts with decoded HTML SHA-256 checksum.
- [`evidence/impeachsaraduterte/2026-12-14/http-headers.txt`](evidence/impeachsaraduterte/2026-12-14/http-headers.txt) — Non-browser Cloudflare challenge headers, TLS cert, and sanitized browser response headers.
- [`evidence/impeachsaraduterte/2026-12-14/dns-rdap.txt`](evidence/impeachsaraduterte/2026-12-14/dns-rdap.txt) — DNS records, Verisign WHOIS, and GoDaddy RDAP output.
- [`evidence/impeachsaraduterte/2026-12-14/SHA256SUMS.txt`](evidence/impeachsaraduterte/2026-12-14/SHA256SUMS.txt) — Verification manifest for the entire evidence directory.
