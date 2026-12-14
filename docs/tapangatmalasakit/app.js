(() => {
  "use strict";

  const PAGE_URL = "https://hubert17.github.io/convictsaranow-diagnostics/tapangatmalasakit/";

  const COPY = {
    en: {
      brandTag: "Public Fact Check",
      pillBadge: "Fact Check · Dec 14, 2026 Snapshot",
      heroTitle:
        "311,389 petition email drafts prepared in visitors' own email apps — zero hardcoded offsets, with real caveats.",
      heroSub:
        "We checked the public page code, live database counters, and domain records of tapangatmalasakit.org without sending any petition. Here is a fair, plain-language look at what it does well and where its gaps are.",
      cardRealLabel: "Petition Email Drafts Prepared",
      cardRealCaption: "No name/email collected by default · Opt-in Bcc off",
      cardCaveatLabel: "Actual Email Send / Delivery",
      cardCaveatNum: "Unverified",
      cardCaveatCaption: '"We cannot see the Send button" · No PIC/DPO contact',
      analogyBanner:
        "Unlike the 18M–24.9M counters on the other two sites, this one uses live counts and explains its math — but 311,389 opened drafts are not 311,389 confirmed sent emails.",
      scaleTitle: "What its 3 disclosed public counters & map totals show (Dec 14, 10:52 PM PHT)",
      m1Name: 'Petition email drafts prepared ("sent" label)',
      m2Name: 'Participation acknowledgments ("Of the 32 Million")',
      m3Name: "Daily engagements (visits, emails, texts, shares)",
      m4Name: "Map placed counts (82 prov. + NCR = 240,355 | 59 Intl = 77,304)",
      snapshotNote:
        "Captured Dec 14, 2026 at 10:52 PM Philippine Time (14:52 UTC) directly from /api/rpc/public_totals and public_place_totals_v2.",

      findingsHeading: "4 Things Every Visitor Should Know",

      f1Kicker: "Finding 1 · How the Numbers Work",
      f1Title: 'Zero hardcoded offsets & honest rules — but "sent" only means "email app opened"',
      f1Body:
        'Every number on tapangatmalasakit.org comes from live Supabase RPC feeds with zero hardcoded offsets, and its built-in "How we count" page openly explains in English, Tagalog, and Bisaya how each counter works. Still, three measurement limits are built right into the code:',
      f1Bullet1:
        '"Sent" vs. 311,389 prepared drafts: The homepage displays 311,389 as "petitions sent to the Senate," even though "How we count" admits: "Counted when the petition opens in a person\'s own email app, ready to send... We cannot see the Send button." Meanwhile, 596,715 ("Of the 32 Million") reflects participation acknowledgments—not verified 2022 voters or unique individuals.',
      f1Bullet2:
        "4 of 24 Senators have no email listed: In get_live_campaign, 20 Senators have email addresses while 4 (Jinggoy Estrada, Loren Legarda, Bato dela Rosa, Rodante Marcoleta) have email: null, and many listed addresses can bounce or throttle bulk mail.",
      f1Bullet3:
        "Telemetry RPCs lack visible Turnstile checks: While /api/confirm checks Cloudflare Turnstile before issuing a badge number, record_actions and record_place_v2 post directly to Supabase with a resettable daily localStorage deviceId() and no visible Turnstile token; their resistance to automated abuse has not been independently established.",
      f1Summary: 'See the proof: "How we count" & direct RPC behavior',
      f1Proof1:
        'HOW_TXT also discloses that on Dec 11–12, returning browsers were counted again each day before per-campaign deduplication started Dec 13 (a browser localStorage ID is an approximation of "once per phone," not a hardware-enforced rule).',
      f1Proof2:
        "Meanwhile, map totals (317,659 across 142 rows) are slightly higher than petitions_prepared (311,389) because place counts are recorded for email, text, or Facebook comment actions.",

      f2Kicker: "Finding 2 · Your Personal Data",
      f2Title: "No name/email collected by default, yet missing controller & DPO contact details",
      f2Body:
        'No direct name, email address, or phone number is collected by the default petition workflow (you send from your own mail app, "Count me in" Bcc defaults to unchecked, and optional GPS maps your province locally). However, pseudonymous daily usage and geographic telemetry (plus standard connection-level IP processing) still occurs, alongside three transparency gaps:',
      f2Bullet1:
        'No identifiable Personal Information Controller (PIC) or DPO contact: Under Section 16 of RA 10173 and NPC guidance, data subjects have the right to know the PIC\'s identity and contact details, and covered entities should publish DPO contact info. #s-privacy cites RA 10173 and offers a "Leave the list" form, but names only "Tapang at Malasakit" with no PIC or DPO contact.',
      f2Bullet2:
        ".org domain & 404 legal routes: tapangatmalasakit.org is 4 days old (Dec 10, 2026) via Cloudflare Registrar with WHOIS redacted. While readers often associate .org with civic nonprofits, .org is an open, unrestricted TLD requiring no nonprofit vetting (unlike .gov.ph/.edu.ph). Direct /privacy, /terms, and /about routes return 404 (not a violation by itself given the in-app notice).",
      f2Bullet3:
        "Public API exposes test metadata: Calling get_live_campaign publicly exposes development/test metadata keys (test_email and test_mobile; values redacted here for privacy) plus placeholder pubmatUrl.",
      f2Summary: "See the proof: opt-in Bcc & local GPS code",
      f2Proof1:
        "In client state, optin defaults to false. Only when checked does mailto() add bcc=join+<province>.<lang>[.p]@tapangatmalasakit.org. GPS coordinates are matched locally against /geo/i.json and /geo/p/*.json.",
      f2Proof2:
        "Only the National Privacy Commission (NPC) can make formal legal determinations under RA 10173.",

      f3Kicker: "Finding 3 · Security & Transport",
      f3Title: "Strongest DNS & browser hardening of the 3 sites — plus a documented HTTP 200 issue",
      f3Body:
        "No malware, credential-stealing scripts, or third-party ad trackers were observed (though this is not a backend security audit). It is the only one of the three sites using DNSSEC, strict DMARC (p=reject), and a SHA-256 hash-pinned Content-Security-Policy.",
      f3Body2:
        "However, documented non-browser curl/Python checks on plain http://tapangatmalasakit.org/ returned HTTP 200 OK instead of redirecting to HTTPS (modern HTTPS-First browsers may auto-upgrade http://, though unredirected plain HTTP skips HSTS on a first plain visit), and www.tapangatmalasakit.org fails DNS lookup (NXDOMAIN).",
      f3Summary: "See the proof: DNSSEC, DMARC & plain HTTP headers",
      f3Proof1:
        'DNS shows active DNSSEC (signedDelegation), Cloudflare Email Routing MX records, and _dmarc TXT "v=DMARC1; p=reject;". HTTPS serves frame-ancestors \'none\', X-Frame-Options: DENY, nosniff, and strict-origin referrer policy.',
      f3Proof2:
        "In archived non-browser checks (http-headers.txt), http://tapangatmalasakit.org/ returned HTTP/1.1 200 OK without a 301/308 redirect, and /favicon.ico returned 404.",

      f4Kicker: "Finding 4 · Fair Cross-Site Takeaway",
      f4Title: "How it compares fairly against the other two campaign sites",
      f4Body:
        "Compared side by side, tapangatmalasakit.org avoids hardcoded 18M–24.9M baselines, discloses its counting rules inline, collects no direct name/email by default via mailto:, and enforces stronger DNS and browser security headers.",
      f4Body2:
        'At the same time, fairness means noting its real flaws too: calling mailto: drafts "petitions sent," omitting Turnstile on direct telemetry RPCs, serving plain HTTP 200 to non-browser clients, and omitting identifiable PIC/DPO contact details.',
      f4Summary: "See the proof: why transparency & verification still differ",
      f4Proof1:
        "convictsaranow.com embeds 24.89M hardcoded regional baselines while reporting 7,941 email-confirmed entries; impeachsaraduterte.com claims 18.06M with 0 client email/ID checks; tapangatmalasakit.org reports 311,389 prepared mailto: drafts with candid rules but unverified actual sending.",

      scopeHeading: "What This Check Proves vs. What It Doesn't Claim",
      scopeProvesTitle: "What Is Proven",
      scopeProves1:
        'Zero hardcoded JS offsets exist; public_totals reports 311,389 petition email drafts prepared (mailto: opens) and 596,715 participation acknowledgments, while #s-how discloses "We cannot see the Send button."',
      scopeProves2:
        "Default flow collects no direct name, email, or phone (optin: false) and resolves GPS locally, while pseudonymous daily/geographic telemetry still runs and #s-privacy omits identifiable PIC/DPO contact details.",
      scopeProves3:
        "/api/confirm uses Turnstile, while telemetry RPCs (record_actions, record_place_v2) do not use the same visible Turnstile check; get_live_campaign exposes redacted test_email and test_mobile keys.",
      scopeProves4:
        "Uses DNSSEC, DMARC p=reject, and hash-pinned CSP (.org open TLD, redacted), while documented non-browser checks on plain http:// returned 200 OK and www. fails DNS lookup.",
      scopeBoundsTitle: "What It Does Not Claim",
      scopeBounds1:
        "It does not claim how many of the 311,389 mailto: opens were actually sent by users or successfully delivered to Senators.",
      scopeBounds2:
        "It does not inspect private Supabase tables or server-side rate-limiting rules inside the Worker or database.",
      scopeBounds3:
        "It does not make a legal ruling under RA 10173—only the National Privacy Commission (NPC) can decide that.",
      scopeBounds4:
        "It is not a penetration test of the Cloudflare Worker or Supabase backend.",

      cmpHeading: "Side-by-Side Comparison (All 3 Sites)",
      cmpIntroBefore: "Read the full breakdowns for ",
      cmpIntroLink: "convictsaranow.com",
      cmpIntroMid: " and ",
      cmpIntroLink2: "impeachsaraduterte.com",
      cmpIntroAfter: ".",
      cmpCaption: "Factual comparison from Dec 14, 2026 read-only inspections",
      cmpColAspect: "Aspect",
      cmpRowAge: "Domain Registered",
      cmpRowTotal: "Claimed Headline Total",
      cmpRowOffsets: "Client-Side Offsets",
      cmpRowEmail: "Email Confirmation / Delivery",
      cmpRowPrivacy: "Privacy / Terms Pages",
      cmpRowSec: "Security & DNS",

      checkHeading: "Check It Yourself (No Coding Needed)",
      checkIntro: "You can verify all three points directly from your browser in under 30 seconds:",
      step1Title: 'Read their "How we count" link',
      step1Desc:
        'Open tapangatmalasakit.org, tap "Yes, I am," then tap "How we count" at the bottom to read the exact disclosure admitting "We cannot see the Send button."',
      step1Link: "Open tapangatmalasakit.org",
      step2Title: "Check the Privacy notice & /privacy route",
      step2Desc:
        'Tap "Privacy notice" in the app to see the RA 10173 text and deletion form (missing PIC/DPO contact details), or open /privacy directly to observe the 404.',
      step2Link: "Check tapangatmalasakit.org/privacy",
      step3Title: "Check domain registration in PIR RDAP",
      step3Desc:
        "Open Public Interest Registry's official RDAP record to confirm the Dec 10, 2026 registration date and active DNSSEC delegation.",
      step3Link: "Open PIR RDAP Record",

      shareHeading: "Share This Fact Check",
      shareDesc:
        "Share a balanced technical look at all three petition websites so readers can compare facts side by side.",
      shareNative: "Share…",
      shareCopy: "Copy link",
      shareFb: "Share on Facebook",
      shareX: "Share on X",
      shareCopied:
        "Link copied! You can paste it into Messenger, Viber, or Facebook.",
      shareManual: "Copy this link: ",

      footerEthics:
        "How this check was done: 100% read-only inspection of public pages, DNS/RDAP records, and read-only public RPCs loaded automatically on visit. Zero petitions were sent and no private systems were probed.",
      devCta:
        "For Developers & Journalists: View Full Technical Report, Verifier Script & Evidence on GitHub →"
    },

    taglish: {
      brandTag: "Public Fact Check",
      pillBadge: "Fact Check · Kuha noong Dec 14, 2026",
      heroTitle:
        "311,389 petition email drafts na inihanda para sa mismong email app ng users — walang hardcoded offsets, pero may mahahalagang caveats.",
      heroSub:
        "Chineck namin ang public page code, live database counters, at domain records ng tapangatmalasakit.org nang hindi nagpadala ng kahit anong petisyon. Ito ang patas na paliwanag kung ano ang maganda at ano ang kulang.",
      cardRealLabel: "Petition Email Drafts Prepared",
      cardRealCaption: "Walang pangalan/email by default · Opt-in Bcc naka-off",
      cardCaveatLabel: "Aktwal na Email Send / Delivery",
      cardCaveatNum: "Unverified",
      cardCaveatCaption: '"We cannot see the Send button" · Walang PIC/DPO contact',
      analogyBanner:
        "Hindi gaya ng 18M–24.9M counters sa dalawang naunang site, live ang bilang dito at may paliwanag — pero ang 311,389 na nabuksang draft ay hindi 311,389 confirmed sent emails.",
      scaleTitle: "Ano ang ipinapakita ng 3 public counters at map totals nito (Dec 14, 10:52 PM PHT)",
      m1Name: 'Petition email drafts prepared (may label na "sent")',
      m2Name: 'Participation acknowledgments ("Of the 32 Million")',
      m3Name: "Daily engagements (visits, emails, texts, shares)",
      m4Name: "Map placed counts (82 prov. + NCR = 240,355 | 59 Intl = 77,304)",
      snapshotNote:
        "Kinuha noong Dec 14, 2026, 10:52 PM PH Time (14:52 UTC) direkta mula sa /api/rpc/public_totals at public_place_totals_v2.",

      findingsHeading: "4 Bagay na Dapat Mong Malaman",

      f1Kicker: "Finding 1 · Paano Gumagana ang Bilang",
      f1Title: 'Walang hardcoded offsets at tapat ang rules — pero ang "sent" ay pagbukas lang ng email app',
      f1Body:
        'Lahat ng numbers sa tapangatmalasakit.org ay galing sa live Supabase RPC feeds nang walang hardcoded offsets, at may built-in na "How we count" page sa English, Tagalog, at Bisaya. Pero may tatlong limitasyon sa mismong code:',
      f1Bullet1:
        '"Sent" vs. 311,389 prepared drafts: Nakalagay sa homepage na 311,389 "petitions sent to the Senate," kahit inaamin ng "How we count": "Binibilang kapag bumukas ang petisyon sa sariling email app ng tao... Hindi namin nakikita ang pagpindot ng Send." Samantala, ang 596,715 ("Of the 32 Million") ay participation acknowledgments—hindi verified 2022 voters o unique individuals.',
      f1Bullet2:
        "4 sa 24 na Senador ay walang email: Sa get_live_campaign, 20 Senador ang may email habang 4 (Jinggoy Estrada, Loren Legarda, Bato dela Rosa, Rodante Marcoleta) ay naka-email: null, at marami ay public/Gmail addresses na pwedeng mag-bounce o ma-throttle.",
      f1Bullet3:
        "Telemetry RPCs walang visible Turnstile check: Gumagamit ng Turnstile ang /api/confirm (badge), habang ang record_actions at record_place_v2 ay nagpo-post direkta sa Supabase gamit ang resettable daily localStorage deviceId() nang walang visible Turnstile token; hindi pa napatutunayan ang anti-abuse protection nila.",
      f1Summary: 'Tingnan ang proof: "How we count" & direct RPC behavior',
      f1Proof1:
        'Inaamin din ng HOW_TXT na noong Dec 11–12, nabilang muli bawat araw ang mga browser na bumalik bago nagsimula ang per-campaign deduplication noong Dec 13 (approximation lang ng "once per phone" ang browser localStorage ID).',
      f1Proof2:
        "Bahagyang mas mataas ang map totals (317,659 sa 142 rows) kaysa petitions_prepared (311,389) dahil binibilang ang lugar para sa email, text, o Facebook comment actions.",

      f2Kicker: "Finding 2 · Personal Data Mo",
      f2Title: "Walang pangalan/email by default, pero kulang ng controller & DPO contact details",
      f2Body:
        'Walang direktang pangalan, email, o phone number na kinokolekta ang default petition flow (sariling mail app mo ang magpapadala, naka-uncheck ang "Count me in" Bcc, at local ang GPS lookup). Pero may pseudonymous daily usage at geographic telemetry pa rin (pati standard IP processing sa network), kasama ng tatlong transparency gaps:',
      f2Bullet1:
        'Walang identifiable Personal Information Controller (PIC) o DPO contact: Sa ilalim ng Section 16 ng RA 10173 at NPC guidance, may karapatan ang data subjects na malaman ang identity at contact ng PIC at published DPO contact details. May #s-privacy at "Leave the list" form ito, pero "Tapang at Malasakit" lang ang nakalagay.',
      f2Bullet2:
        ".org domain at 404 legal routes: 4 days old ang tapangatmalasakit.org (Dec 10, 2026) sa Cloudflare Registrar (redacted WHOIS). Bagaman madalas iniuugnay sa nonprofits ang .org, open at unrestricted TLD ito na walang nonprofit vetting (di gaya ng .gov.ph/.edu.ph). Hindi awtomatikong violation ang 404 sa /privacy dahil may in-app notice.",
      f2Bullet3:
        "May exposed test metadata sa public API: Ibinabalik ng get_live_campaign ang test_email at test_mobile keys (redacted dito ang values para sa privacy) at placeholder pubmatUrl.",
      f2Summary: "Tingnan ang proof: opt-in Bcc & local GPS code",
      f2Proof1:
        "Naka-optin: false ito by default. Kapag chineck lang saka maglalagay ng bcc=join+<province>.<lang>[.p]@tapangatmalasakit.org. Sa /geo/i.json at /geo/p/*.json naghahanap ng province locally.",
      f2Proof2:
        "Tanging National Privacy Commission (NPC) lang ang pwedeng magbigay ng legal ruling sa ilalim ng RA 10173.",

      f3Kicker: "Finding 3 · Security at Transport",
      f3Title: "Pinakamatibay ang DNS & browser hardening sa 3 sites — plus documented HTTP 200 issue",
      f3Body:
        "Walang nakitang malware, password-stealing script, o third-party ad trackers sa aming read-only check (hindi ito full backend audit). Ito lang sa tatlong site ang may DNSSEC, strict DMARC (p=reject), at SHA-256 hash-pinned Content-Security-Policy.",
      f3Body2:
        "Gayunpaman, sa documented non-browser curl/Python checks, nagbalik ang plain http://tapangatmalasakit.org/ ng HTTP 200 OK imbes na HTTPS redirect (pwedeng i-upgrade ng HTTPS-First browsers, pero laktaw ang HSTS sa unang plain visit), at NXDOMAIN ang www.tapangatmalasakit.org.",
      f3Summary: "Tingnan ang proof: DNSSEC, DMARC & plain HTTP headers",
      f3Proof1:
        'May active DNSSEC (signedDelegation), Cloudflare Email Routing MX, at _dmarc TXT "v=DMARC1; p=reject;". Naka-set din sa HTTPS ang frame-ancestors \'none\', X-Frame-Options: DENY, nosniff, at strict-origin.',
      f3Proof2:
        "Sa archived non-browser checks (http-headers.txt), walang 301/308 redirect ang http://tapangatmalasakit.org/ (HTTP/1.1 200 OK), at 404 ang /favicon.ico.",

      f4Kicker: "Finding 4 · Patas na Paghahambing",
      f4Title: "Paano ito maihahambing nang patas sa dalawang naunang site",
      f4Body:
        "Kapag pinagtabi, iwas ang tapangatmalasakit.org sa hardcoded na 18M–24.9M baselines, malinaw nitong sinasabi kung paano nagbibilang, walang kinukuhang pangalan/email by default via mailto:, at mas mahigpit ang DNS at CSP headers.",
      f4Body2:
        'Pero para patas, mahalagang banggitin din ang mga pagkukulang nito: pagtawag ng "petitions sent" sa mailto: drafts, walang visible Turnstile sa direct telemetry RPCs, plain HTTP 200 sa non-browser checks, at walang identifiable PIC/DPO contact.',
      f4Summary: "Tingnan ang proof: pagkakaiba sa transparency & verification",
      f4Proof1:
        "May 24.89M hardcoded regional offsets ang convictsaranow.com vs. 7,941 email-confirmed entries; 18.06M naman ang claim ng impeachsaraduterte.com nang walang client email/ID check; 311,389 prepared mailto: drafts ang sa tapangatmalasakit.org na may malinaw na rules pero hindi verified kung na-click ang Send.",

      scopeHeading: "Ano ang Napatunayan vs. Hindi Sinasabi ng Check na Ito",
      scopeProvesTitle: "Ano ang Napatunayan",
      scopeProves1:
        'Walang hardcoded JS offsets; 311,389 petition email drafts prepared (mailto: opens) at 596,715 participation acknowledgments ang nasa public_totals, at inaamin ng #s-how na "We cannot see the Send button."',
      scopeProves2:
        "Walang direktang pangalan/email/phone by default (optin: false) at local ang GPS lookup, habang may pseudonymous daily/geographic telemetry pa rin at kulang ng PIC/DPO contact sa #s-privacy.",
      scopeProves3:
        "May Turnstile ang /api/confirm, habang walang visible Turnstile ang telemetry RPCs (record_actions, record_place_v2); may redacted test_email at test_mobile keys sa get_live_campaign.",
      scopeProves4:
        "May DNSSEC, DMARC p=reject, at hash-pinned CSP (.org open TLD, redacted), pero nagbalik ng 200 OK ang documented non-browser checks sa plain http:// at NXDOMAIN ang www.",
      scopeBoundsTitle: "Ano ang Hindi Sinasabi Nito",
      scopeBounds1:
        "Hindi nito sinasabi kung ilan sa 311,389 na nagbukas ng mailto: ang totoong nag-click ng Send o natanggap ng mga Senador.",
      scopeBounds2:
        "Hindi nito nasisilip ang private Supabase tables o backend rate-limiting rules ng Worker at database.",
      scopeBounds3:
        "Hindi ito nagbibigay ng legal verdict sa RA 10173—National Privacy Commission (NPC) lang ang pwedeng mag-decide noon.",
      scopeBounds4:
        "Hindi ito penetration test ng Cloudflare Worker o Supabase backend.",

      cmpHeading: "Kapag pinagtabi ang tatlong sites",
      cmpIntroBefore: "Basahin din ang kumpletong breakdown ng ",
      cmpIntroLink: "convictsaranow.com",
      cmpIntroMid: " at ",
      cmpIntroLink2: "impeachsaraduterte.com",
      cmpIntroAfter: ".",
      cmpCaption: "Factual comparison mula sa Dec 14, 2026 read-only inspections",
      cmpColAspect: "Detalye",
      cmpRowAge: "Kailan Ni-register",
      cmpRowTotal: "Claim na Total",
      cmpRowOffsets: "Hardcoded sa JS?",
      cmpRowEmail: "Email Confirmation / Delivery",
      cmpRowPrivacy: "Privacy / Terms Pages",
      cmpRowSec: "Security & DNS",

      checkHeading: "I-check Mismo (Walang Coding)",
      checkIntro: "Pwede mong i-verify mismo sa browser sa loob ng wala pang 30 seconds:",
      step1Title: 'Basahin ang link na "How we count"',
      step1Desc:
        'Buksan ang tapangatmalasakit.org, pindutin ang "Yes, I am," tapos pindutin ang "How we count" sa baba para makita ang mismong pag-amin na "We cannot see the Send button."',
      step1Link: "Buksan ang tapangatmalasakit.org",
      step2Title: "I-check ang Privacy notice at /privacy route",
      step2Desc:
        'I-tap ang "Privacy notice" sa app para makita ang RA 10173 text at deletion form (kulang ng PIC/DPO contact details), o buksan ang /privacy para makita ang 404.',
      step2Link: "I-check ang tapangatmalasakit.org/privacy",
      step3Title: "I-check ang domain registration sa PIR RDAP",
      step3Desc:
        "Buksan ang official PIR RDAP record para makita ang Dec 10, 2026 registration date at active DNSSEC delegation.",
      step3Link: "Buksan ang PIR RDAP Record",

      shareHeading: "I-share Itong Fact Check",
      shareDesc:
        "I-share ang patas at technical na pagsusuri sa tatlong petition websites para mapagkumpara ng mga tao ang facts.",
      shareNative: "Share…",
      shareCopy: "Copy link",
      shareFb: "Share sa Facebook",
      shareX: "Share sa X",
      shareCopied:
        "Na-copy na ang link! Pwede mo nang i-paste sa Messenger, Viber, o Facebook.",
      shareManual: "I-copy itong link: ",

      footerEthics:
        "Paano ito ginawa: 100% read-only checking lang ng public pages, DNS/RDAP records, at public RPCs na automatic na nilo-load ng browser. Walang pinadalang petisyon at walang private system na pinakialaman.",
      devCta:
        "Para sa Developers & Journalists: Tingnan ang Full Technical Report, Verifier Script & Evidence sa GitHub →"
    }
  };

  let currentLang = "en";

  const langButtons = Array.from(document.querySelectorAll("[data-lang-btn]"));
  const tabLinks = Array.from(document.querySelectorAll("[data-tab-link]"));
  const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
  const fbLink = document.getElementById("share-fb");
  const xLink = document.getElementById("share-x");
  const nativeBtn = document.getElementById("share-native");
  const copyBtn = document.getElementById("share-copy");
  const statusEl = document.getElementById("share-status");

  function buildShareUrl(lang) {
    return lang === "taglish" ? `${PAGE_URL}?lang=taglish` : PAGE_URL;
  }

  function updateShareLinks(lang) {
    const shareUrl = buildShareUrl(lang);
    const shareText =
      lang === "taglish"
        ? "tapangatmalasakit.org fact check: 311,389 prepared sa sariling email app, walang hardcoded offsets — pero may mailto/HTTP caveats."
        : "tapangatmalasakit.org fact check: 311,389 prepared via email app with zero hardcoded offsets — plus mailto, plaintext HTTP, and DPO caveats.";

    if (fbLink) {
      fbLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    }
    if (xLink) {
      xLink.href = `https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    }
  }

  function applyLanguage(lang, syncUrl) {
    const next = lang === "taglish" ? "taglish" : "en";
    currentLang = next;
    const dict = COPY[next];

    document.documentElement.lang = next === "taglish" ? "fil" : "en";

    for (const node of i18nNodes) {
      const key = node.getAttribute("data-i18n");
      if (key && Object.hasOwn(dict, key)) {
        node.textContent = dict[key];
      }
    }

    for (const btn of langButtons) {
      const isMatch = btn.getAttribute("data-lang-btn") === next;
      btn.setAttribute("aria-pressed", String(isMatch));
    }

    for (const tab of tabLinks) {
      const target = tab.getAttribute("data-tab-link");
      const base =
        target === "convict"
          ? "../"
          : target === "impeach"
            ? "../impeachsaraduterte/"
            : "./";
      tab.href = next === "taglish" ? `${base}?lang=taglish` : base;
    }

    updateShareLinks(next);

    if (statusEl) {
      statusEl.textContent = "";
    }

    if (syncUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (next === "taglish") {
        url.searchParams.set("lang", "taglish");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState(null, "", url.toString());
    }
  }

  for (const btn of langButtons) {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"), true);
    });
  }

  if (nativeBtn && typeof navigator.share === "function") {
    nativeBtn.hidden = false;
    nativeBtn.addEventListener("click", async () => {
      const shareUrl = buildShareUrl(currentLang);
      const title =
        currentLang === "taglish"
          ? "tapangatmalasakit.org — 311,389 Prepared, Walang Offsets (May Caveats)"
          : "tapangatmalasakit.org — 311,389 Prepared via Email App, Zero Offsets — With Caveats";
      try {
        await navigator.share({ title, url: shareUrl });
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const shareUrl = buildShareUrl(currentLang);
      const dict = COPY[currentLang];
      try {
        await navigator.clipboard.writeText(shareUrl);
        if (statusEl) statusEl.textContent = dict.shareCopied;
      } catch {
        if (statusEl) statusEl.textContent = dict.shareManual + shareUrl;
      }
    });
  }

  const initialParams = new URLSearchParams(window.location.search);
  const initialLang = initialParams.get("lang") === "taglish" ? "taglish" : "en";
  applyLanguage(initialLang, false);

  const siteTabs = document.querySelector(".site-tabs");
  const activeTab = siteTabs ? siteTabs.querySelector('[aria-current="page"]') : null;
  if (siteTabs && activeTab && siteTabs.scrollWidth > siteTabs.clientWidth) {
    try {
      activeTab.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
    } catch {
      activeTab.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }

  const topbar = document.querySelector(".topbar");
  if (topbar) {
    let lastY = Math.max(0, window.scrollY);
    window.addEventListener(
      "scroll",
      () => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = Math.max(0, Math.min(window.scrollY, maxScroll));
        const delta = y - lastY;
        if (Math.abs(delta) < 6) return;
        if (y <= topbar.offsetHeight) {
          topbar.classList.remove("is-hidden");
        } else if (delta > 0) {
          topbar.classList.add("is-hidden");
        } else {
          topbar.classList.remove("is-hidden");
        }
        lastY = y;
      },
      { passive: true }
    );
  }
})();
