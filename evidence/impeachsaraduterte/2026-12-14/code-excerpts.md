# Verbatim Client-Side Code Excerpts for `impeachsaraduterte.com` (2026-12-14)

All excerpts below are minimal verbatim snippets quoted from the decoded homepage HTML (`https://impeachsaraduterte.com/`) captured during a user browser session at `2026-12-14T14:18:45.333Z` (`10:18 PM PHT`). The full third-party HTML document is not redistributed here; its byte length and SHA-256 checksum are recorded below for verification.

- **Document URL:** `https://impeachsaraduterte.com/`
- **Decoded Byte Length:** `37,206` bytes
- **SHA-256:** `afa46b831527dcce2592848a81c048ec82dce11cd9b391e57eab1d00cb53e0b1`

---

## 1. Headline Counter Label, `GOAL` Constant & 5-Minute Polling

```html
<section class="signature-banner card">
  <div class="signature-banner-left">
    <div class="counter-label">Total Verified Signatures</div>
    <div id="counter" class="counter-number">Loading...</div>
    <p class="signature-banner-copy">National signature count across all participating provinces and cities.</p>
  </div>
  <div class="signature-banner-right">
    <div class="progress-track"><div id="progressBar" class="progress-bar"></div></div>
    <p class="fineprint">Goal: <strong id="goalText">500,000</strong> public signatures</p>
    <div class="visual-note"><span class="dot"></span><span>Live counter active</span></div>
  </div>
</section>
```

```js
const SIGN_ENDPOINT='/api/sign.php';
const COUNTER_ENDPOINT='/api/counter.php';
const STORAGE_KEY='sara_impeachment_signature_signed_v1';
const COOKIE_KEY='sara_impeachment_signed';
const GOAL=500000;
const MIN_FORM_SECONDS=3;
const MAX_EMAIL_LENGTH=254;
...
fetchServerCount();
lockFormIfSigned();
setInterval(fetchServerCount,300000);
```

- **Observation:** Unlike `convictsaranow.com`, there are no hardcoded client-side offset constants added to the counter; `fetchServerCount()` fetches `/api/counter.php?t=...` and passes `data.count` and `data.provinces` directly to `animateCount()` and `renderProvinceBreakdown()`. The `GOAL` constant (`500,000`) is exceeded by `36.13x` (`18,063,530` at capture).

---

## 2. Signing Form, Turnstile Sitekey & "Vetted / Digital Fingerprint" Fineprint

```html
<form id="signatureForm" method="post" action="javascript:void(0)" autocomplete="on" novalidate>
  <input type="text" id="website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0;height:0;width:0;">
  <input type="hidden" id="formStartedAt" value="">
  <div>
    <label for="email">Email address</label>
    <input id="email" type="email" placeholder="your@email.com" autocomplete="email" required>
  </div>
  <div>
    <label for="province">Province</label>
    <select id="province" required>
      <option value="">Select your province</option>
      ... (83 options: 82 provinces + Metro Manila; no Overseas/OFW option) ...
    </select>
  </div>
  <div class="cf-turnstile" data-sitekey="0x4AAAAAADNHUfHcpNnE3dxY"></div>
  <button id="signBtn" class="btn btn-primary" type="submit">Sign Signature</button>
  <div id="status" class="status"></div>
</form>
<p class="fineprint">Our system captures your IP Address, digital fingerprint as part of the signature validation process. All signatures are vetted and performed by an actual human being.</p>
```

---

## 3. `notifySignEndpoint()`, `submit` Handler & Synchronous Count Update

```js
function setCookie(name,value,days){const expires=new Date(Date.now()+days*864e5).toUTCString();document.cookie=`${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`}
function getCookie(name){return document.cookie.split('; ').find(row=>row.startsWith(name+'='))?.split('=')[1]}
function hasSigned(){return localStorage.getItem(STORAGE_KEY)==='yes'||getCookie(COOKIE_KEY)==='yes'}
function markSigned(){localStorage.setItem(STORAGE_KEY,'yes');setCookie(COOKIE_KEY,'yes',365)}
function normalizeEmail(value){return String(value||'').trim().toLowerCase()}
function isValidEmail(value){if(!value||value.length>MAX_EMAIL_LENGTH)return false;return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)}
function passedBotHeuristics(){const elapsedSeconds=(Date.now()-Number(formStartedAt.value||Date.now()))/1000;return honeypot.value===''&&elapsedSeconds>=MIN_FORM_SECONDS}
```

```js
async function notifySignEndpoint(emailValue,provinceValue){const turnstileToken=document.querySelector('[name="cf-turnstile-response"]')?.value||'';const response=await fetch(SIGN_ENDPOINT,{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({email:emailValue,province:provinceValue,turnstileToken:turnstileToken,clientTimestamp:new Date().toISOString()})});const raw=await response.text();let data;try{data=JSON.parse(raw)}catch(e){throw new Error(raw||'Invalid JSON from sign.php')}if(!response.ok||!data.success)throw new Error(data.error||'Signature failed');if(typeof data.count!=='undefined')animateCount(Number(data.count||0));if(data.provinces)renderProvinceBreakdown(data.provinces);if(typeof turnstile!=='undefined')turnstile.reset();return data}
```

```js
try{await notifySignEndpoint(normalizedEmail,provinceValue);markSigned();lockFormIfSigned();fetchServerCount();showToast('Thank you. Your signature has been counted and this browser is now marked as signed.')}
```

- **Observations:**
  1. The POST payload contains only `{email, province, turnstileToken, clientTimestamp}` — no client-side digital fingerprint field, no full name, no voter ID, and no consent flag.
  2. `POST /api/sign.php` returns updated `count` and `provinces` synchronously on submission, and the UI immediately informs the user *"Your signature has been counted"* — with zero email-inbox confirmation link or OTP step observed in client code.

---

## 4. `#privacyNotice` Non-Recording `"I Agree"` Button & Plaintext Gmail Exposure

```html
<div id="privacyNotice" ...>
  ...
  For questions or data privacy concerns, contact
  <a href="/cdn-cgi/l/email-protection#a9c3dcc8c7c5dcc7c8cacccbdce9cec4c8c0c587cac6c4" ...><span class="__cf_email__" data-cfemail="e9839c8887859c87888a8c8b9ca98e84888085c78a8684">[email&#160;protected]</span></a>.
  ...
  <button onclick="if (!window.__cfRLUnblockHandlers) return false; document.getElementById('privacyNotice').style.display='none';" ... data-cf-modified-21f7613386dd1f48ca372eef-="">
    I Agree
  </button>
</div>
```

```js
function lockFormIfSigned(){if(!hasSigned())return;email.disabled=true;province.disabled=true;signBtn.disabled=true;signBtn.textContent='Already Signed';setStatus('You already signed from this browser. Thank you for standing for accountability. If you want to delete your data or have any data related concerns. Please contact juanlunacebu@gmail.com','success')}
```

- **Observations:**
  1. Clicking `"I Agree"` only sets `display='none'` on `#privacyNotice` — it records no consent timestamp/flag and does not gate form submission.
  2. Both Cloudflare Email Protection (`data-cfemail`) and the inline `lockFormIfSigned()` string resolve to `juanlunacebu@gmail.com` (exposed in plaintext inside the inline script).

---

## 5. `renderProvinceBreakdown()` (XSS-Safe DOM Construction) & 83-Province List

```js
function renderProvinceBreakdown(provinces){
  if(!provinceGrid) return;
  const allowedProvinces = getAllowedFrontendProvinces();
  provinceGrid.innerHTML = '';
  allowedProvinces
    .map(name => {
      const rawCount = provinces && Object.prototype.hasOwnProperty.call(provinces, name)
        ? provinces[name]
        : 0;
      const count = Number.isFinite(Number(rawCount)) && Number(rawCount) >= 0
        ? Math.floor(Number(rawCount))
        : 0;
      return [name, count];
    })
    .sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .forEach(([name,count]) => {
      const item = document.createElement('div');
      item.className = 'province-item';
      const left = document.createElement('span');
      left.className = 'province-name';
      left.textContent = name;
      const right = document.createElement('strong');
      right.textContent = count.toLocaleString();
      item.appendChild(left);
      item.appendChild(right);
      provinceGrid.appendChild(item);
    });
}
```
