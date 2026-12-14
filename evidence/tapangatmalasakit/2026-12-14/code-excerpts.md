# Verbatim Client-Side Code Excerpts for `tapangatmalasakit.org` (2026-12-14)

All excerpts below are minimal verbatim snippets quoted from the public HTML document served at `https://tapangatmalasakit.org/`, captured on `2026-12-14T14:52:29Z` (`22:52 PHT`). The full 242 KB third-party document is not redistributed here; its byte length and SHA-256 checksum are recorded below for verification.

- **Document URL:** `https://tapangatmalasakit.org/`
- **Byte Length:** `242,388` bytes
- **SHA-256:** `751e20532edab790e3ee7a6c658db96f76dc238567da0072d2ec8e5b5f188015`

---

## 1. Hash-Pinned `<meta>` Content-Security-Policy

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://challenges.cloudflare.com 'sha256-GyvxdRQd9kjyXvccHmEW+z+Q5FySy4PjVZBgTHDQuxQ=' 'sha256-lZG49blYohF7dobvuaXqH1qIzD0qu+tSHq49H/bbFN8='; frame-src https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob: https://bnfnbaoszetkewdqulcr.supabase.co; connect-src 'self' https://bnfnbaoszetkewdqulcr.supabase.co https://challenges.cloudflare.com; object-src 'none'; base-uri 'none'; form-action 'none'">
```

---

## 2. Landing Counter Display (`#countBox`)

```html
<div class="count" id="countBox" hidden><div class="n" id="petN"></div><div class="l1">petitions sent to the Senate</div><div class="cm" id="cmLine" hidden><b id="cmN"></b> of the 32 Million</div><div class="eng"><span><b id="countN"></b> engagements</span><span id="provS" hidden><b id="provN"></b> provinces</span><span id="ctryS" hidden><b id="ctryN"></b> countries</span></div><div class="fz" id="floatZone" aria-hidden="true"></div></div>
```

- Populated directly from `POST /api/rpc/public_totals` (`petitions_prepared` → `#petN`, `confirmed` → `#cmN`, `engagements` → `#countN`, `provinces` → `#provN`, `countries` → `#ctryN`) with no hardcoded client-side offsets.

---

## 3. Built-In `"How we count"` Disclosure (`HOW_TXT`)

```js
var HOW_TXT = {
  en: { btn: 'How we count', rows: [['Petitions sent to the Senate', 'Counted when the petition opens in a person’s own email app, ready to send. One per person: from 13 Dec, once per phone for the whole campaign, plus anyone else who petitions on the same phone. From 11 to 12 Dec, once per phone each day. We cannot see the Send button. Your badge number is your place in this count.'],
    ['Of the 32 Million', 'Phones that tapped “Yes, I am.” From 13 Dec, each phone counts once. On 11 and 12 Dec, a phone that came back on another day was counted again. Someone else who petitions on the same phone counts too.'],
    ['Engagements', 'Visits, emails, texts, shares and Facebook comments, each once per phone each day.']], end: 'No names are kept with these numbers.' },
  tl: { btn: 'Paano kami nagbibilang', rows: [['Petisyong naipadala sa Senado', 'Binibilang kapag bumukas ang petisyon sa sariling email app ng tao, handa nang ipadala. Isa bawat tao: mula Dis 13, isang beses bawat phone sa buong kampanya, kasama ang iba pang nagpetisyon sa parehong phone. Mula Dis 11 hanggang 12, isang beses bawat phone bawat araw. Hindi namin nakikita ang pagpindot ng Send. Ang numero sa badge mo ay ang puwesto mo sa bilang na ito.'], ... ] }
};
```

---

## 4. `mailto:` Delivery & `"Count me in"` Opt-In Defaults

```js
var S = {
  ...
  optin: false,
  ...
};
...
MAIL_DOMAIN = 'tapangatmalasakit.org';
function joinAddress() { // join+bukidnon.tl.p@… : province (or cc-<country>), language, p = pinned
  var key = S.country === 'PH' ? S.province.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'cc-' + String(S.country || 'xx').toLowerCase();
  return 'join+' + key + '.' + S.lang + (S.located ? '.p' : '') + '@' + MAIL_DOMAIN;
}
function mailto(addrs, subj, b) {
  return 'mailto:' + addrs.map(encodeURIComponent).join(',') + '?' + (S.optin ? 'bcc=' + encodeURIComponent(joinAddress()) + '&' : '') + 'subject=' + enc(subj) + '&body=' + enc(b);
}
```

```js
btn.onclick = function (e) {
  e.preventDefault();
  if (!addrs.length) { toast('No email addresses yet for these senators.'); return; }
  if (S.mailStep === 0) count('email');
  if (fbAndroid) watchEmailOpened(S.mailStep);
  openOut(this.href);
  ...
};
```

---

## 5. Badge Claim (`/api/confirm` with Turnstile) vs. Direct Supabase Telemetry (`record_actions`)

```js
claimNumber.p = personToken().then(function (token) {
  return fetch('/api/confirm', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug: camp.slug, lang: S.lang, device: personDevice(), token: token || '', why: token ? '' : TS_ERR }) });
}).then(function (r) {
  if (r.ok) return r.json().then(function (d) { return keep(d && d.n); });
  if (r.status === 429 || r.status === 403) return null;
  return direct();
}, direct)
```

```js
function deviceId() {
  var day = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10), saved = store.get('dev');
  if (saved && saved.slice(0, 10) === day) return saved.slice(11);
  var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
  var id = Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  store.set('dev', day + ':' + id); deviceId.mem = id; return id;
}

var sent = batchOk ? fetch(CFG.supabaseUrl + '/rest/v1/rpc/record_actions', {
  method: 'POST', keepalive: !!leaving, headers: { apikey: CFG.publishableKey, 'Content-Type': 'application/json' },
  body: JSON.stringify({ p_slug: slug, p_kinds: kinds, p_lang: lang, p_device: dev })
}) ...
```

- **Observation:** `/api/confirm` verifies a Cloudflare Turnstile token (`0x4AAAAAAGuk-6LZYehIqSBX`) via the Worker, whereas `record_actions` (which feeds engagement counts) and `record_place_v2` post directly to Supabase using only the public `publishableKey` and a client-generated daily `deviceId()`.

---

## 6. In-App Privacy Notice (`#s-privacy`) & Self-Service Deletion (`#leaveForm`)

```html
<section class="screen" id="s-privacy">
  ...
  <b>Sensitive information</b>
  <p>Joining shows support for a political cause. We treat it as sensitive personal information under the Data Privacy Act of 2012 and keep it only with your consent.</p>
  <b>Your rights</b>
  <p>You can ask to see, correct or delete your information, or leave at any time. You may also bring a concern to the National Privacy Commission.</p>
  <form class="panel" id="leaveForm" style="display:flex;flex-direction:column;gap:8px">
    <b>Leave the list</b>
    <label class="q" for="le">Your email</label><input id="le" type="email" required autocomplete="email">
    <button class="btn2" type="submit" id="leaveBtn">Remove me and delete my information</button>
    <span class="note" id="leaveDone" hidden style="text-align:left;color:var(--lime)">✓ Request received. We confirm by email and remove you within 24 hours.</span>
  </form>
</section>
```

- **Observation:** `#s-privacy` explicitly cites RA 10173 and offers self-service `request_leave` removal, yet omits any legal entity name, registered Data Protection Officer, physical address, or contact email, and direct routes `/privacy`, `/terms`, and `/about` return HTTP `404`.
