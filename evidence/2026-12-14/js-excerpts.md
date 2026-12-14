# Verbatim Client-Side JavaScript Excerpts (2026-12-14)

All excerpts below are minimal verbatim snippets quoted from publicly served Next.js / Turbopack client bundles at `https://convictsaranow.com/_next/static/immutable/chunks/`, captured on `2026-12-14 UTC`. Full minified third-party bundles are not redistributed here; their SHA-256 checksums are recorded below for independent verification.

## Referenced Chunk SHA-256 Checksums

| Chunk URL | Size | SHA-256 |
|---|---:|---|
| `https://convictsaranow.com/_next/static/immutable/chunks/1qeud3r8ch41g.js` | 10,071 B | `084a5f94cd47acb605a19f2cf3c5c2dd4e9ad2c9ed1726c76bff061854b2552b` |
| `https://convictsaranow.com/_next/static/immutable/chunks/09ie_mxdqfrgj.js` | 6,798 B | `eec44db07e0abb8ab07c9edeb6e339bf7e79b0ced8351b1304b08687a878ce15` |
| `https://convictsaranow.com/_next/static/immutable/chunks/2l30_gk3ujz_y.js` | 16,353 B | `3ac1b58b8deba0ccd3b1b3419f6246032270c9ba1c01e252a7a2a516d61114a8` |
| `https://convictsaranow.com/_next/static/immutable/chunks/25c8mg0dgnhaj.js` | 17,529 B | `d270183f495cde80542e91ec0b67bfa1e5f2b4024e5aee85073a92d37c7a85ed` |
| `https://convictsaranow.com/_next/static/immutable/chunks/0mykdlx4ktjne.js` | 9,700 B | `09674dc31a3c54a65d34a7ae04d58048939c722a5d48c5796eb78676dc9feb2d` |

---

## 1. Hardcoded Regional Baseline Constants & Offset Formula (`1qeud3r8ch41g.js`, Module `36236`)

```js
let b=new Intl.NumberFormat("en-PH").format,c={LUZON:{total:0xe1713b,confirmed:3790},VISAYAS:{total:6034585,confirmed:646},MINDANAO:{total:3442256,confirmed:269},OVERSEAS:{total:647809,confirmed:976}};a.s(["K",0,function(a,b){let d=c[a];return d.total+(b??d.confirmed)-d.confirmed},"L",0,b,"a",0,5e3],36236);
```

Decoded values:
- `LUZON`: `0xe1713b` = `14,774,587`; `confirmed` = `3,790` → constant offset = `14,770,797`
- `VISAYAS`: `total` = `6,034,585`; `confirmed` = `646` → constant offset = `6,033,939`
- `MINDANAO`: `total` = `3,442,256`; `confirmed` = `269` → constant offset = `3,441,987`
- `OVERSEAS`: `total` = `647,809`; `confirmed` = `976` → constant offset = `646,833`
- Sum of constant offsets = `24,893,556`. Function `K(region, liveConfirmed)` computes `offset + liveConfirmed`.

---

## 2. English vs. Tagalog Counter Label Mismatch (`1qeud3r8ch41g.js`, Module `32091`)

```js
let r={en:{tally:"Total Verified Signatures",combined:"Total Verified Signatures",loading:"Loading live counts…",live:"Live Count",stale:"Showing the last available online counts."},tl:{tally:"Manu-manong bilang na iniulat ng tagapag-organisa",combined:"Tala ng tagapag-organisa + mga nagpatala online",loading:"Kinukuha ang live na bilang…",live:"Live na Bilang",stale:"Ipinapakita ang huling nakuhang bilang online."}};
```

Literal translation of the Tagalog strings in `r.tl`:
- `tally`: `"Manual count reported by the organizer"`
- `combined`: `"Organizer's tally + online registrants"`

---

## 3. Monotonic Clamping on Polled Total (`1qeud3r8ch41g.js`, Module `42968`)

```js
42968,a=>{var b=a.i(63750);a.s(["f",0,function(a){let{stats:c,failed:d}=(0,b.f)("/api/public/reported-signup-total");return{total:Math.max(a,c?.total??a),stats:c,failed:d}}])}
```

Ensures the displayed total never drops below SSR `initialTotal` during a browser session.

---

## 4. `/petition` Section ID & Regional Allocation Rendering (`09ie_mxdqfrgj.js`, Module `40486`)

```js
(0,b.jsxs)("section",{className:"petition-counts",id:"reported-hand-count","aria-labelledby":"petition-counts-title",children:[(0,b.jsxs)("div",{className:"petition-section-heading",children:[(0,b.jsx)("h2",{className:"eyebrow",id:"petition-counts-title",children:v.total}),(0,b.jsx)("p",{className:"petition-display-total",children:(0,f.L)(n)})]}),(0,b.jsx)("h3",{className:"petition-region-title",children:v.regionTitle}),(0,b.jsx)("div",{className:"petition-region-grid",role:"group","aria-label":v.regionTitle,children:e.s.map(a=>(0,b.jsxs)("article",{className:"petition-region-card",children:[(0,b.jsx)("h3",{children:e.e[a][m]}),(0,b.jsx)("strong",{className:"petition-region-allocation",children:(0,f.L)((0,f.K)(a,p?.counts[a]))})]},a))})]})
```

Uses `id="reported-hand-count"` and calls `K(region, p?.counts[region])` from module `36236` with the live counts from `/api/public/stats`.

---

## 5. CTA Click Beacon (`2l30_gk3ujz_y.js`, Module `251`)

```js
251,a=>{a.s(["f",0,function(a){("auxclick"!==a.type||1===a.button)&&fetch("/api/public/petition-click",{method:"POST",keepalive:!0}).catch(()=>{})}])}
```

Attached to `onClick` and `onAuxClick` on the `"YES, CONVICT"` CTA button/link before the user reaches `/petition` or submits a signature.

---

## 6. Signing Submission & Cloudflare Turnstile (`25c8mg0dgnhaj.js`, Modules `66807` & `89972`)

```js
let b=await fetch("/api/signatures/start",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({fullName:r,email:t,region:v,provinceCode:x||void 0,regionMethod:"manual_selection",language:a,consent:z,consentVersion:l.consentVersion,eligibilityAttested:B,turnstileToken:D})})
```

```js
let e=b.render(g.current,{sitekey:"0x4AAAAAAGsNaWvgBKsWruUa",callback:b=>{c&&(l(null),a(b))},"expired-callback":()=>{c&&a("")},"timeout-callback":d,"error-callback":d});
```

---

## 7. Privacy Self-Service Verification via URL Hash (`0mykdlx4ktjne.js`, Module `13351`)

```js
let f=()=>window.location.hash.slice(1)
...
let b=await fetch("/api/privacy/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:a})})
```

Reads the verification token from `window.location.hash` (fragment identifier), preventing token leakage in HTTP `Referer` headers or server access logs.
