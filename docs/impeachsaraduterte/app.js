(() => {
  "use strict";

  const PAGE_URL = "https://hubert17.github.io/convictsaranow-diagnostics/impeachsaraduterte/";

  const COPY = {
    en: {
      brandTag: "Public Fact Check",
      pillBadge: "Fact Check · Dec 14, 2026 Snapshot",
      heroTitle:
        'The website claims 18.06 million "verified signatures" — its own code has zero email verification steps.',
      heroSub:
        "We checked the public page code, live counter feed, and public domain records of impeachsaraduterte.com without submitting any form or bypassing security checks. Here is what everyday visitors should know.",
      cardShownLabel: 'Claimed "Total Verified Signatures"',
      cardShownCaption: "36.1× its own 500,000 goal (opaque API)",
      cardStepsLabel: "Email / Voter Verification Steps",
      cardStepsCaption: "Counted immediately on submit; no Privacy/Terms pages",
      analogyBanner:
        "Its claimed counts equal 60.2% of Cavite's registered voters and 42.3% of Batanes's entire population (including children) — with zero inbox confirmation.",
      scaleTitle:
        "Claimed counts equivalent to % of official COMELEC May 2025 registered voters",
      scalePhName: "Total Philippines",
      snapshotNote:
        "Numbers captured Dec 14, 2026 at 10:18 PM Philippine Time (14:18 UTC) via a normal browser session behind Cloudflare. Benchmarks: COMELEC May 2025 voters & PSA 2024 Census.",

      findingsHeading: "4 Things Every Visitor Should Know",

      f1Kicker: "Finding 1 · No Email or Voter-ID Check",
      f1Title: '"Verified" and "vetted" — yet client code counts instantly with no inbox check',
      f1Body:
        'The page calls the counter "Total Verified Signatures" and claims: "Our system captures your IP Address, digital fingerprint as part of the signature validation process. All signatures are vetted and performed by an actual human being." Yet its visible protections (Turnstile, honeypot, 3-second timer) only filter bots—the browser code checks email format only, counts immediately on submit, and sends no digital fingerprint field.',
      f1QuoteClaimLang: "What the Page Tells Visitors",
      f1QuoteClaimText: '"Total Verified Signatures … All signatures are vetted"',
      f1QuoteClaimGloss: "Claims IP + digital fingerprint validation.",
      f1QuoteCodeLang: "What the Page's Code Actually Does",
      f1QuoteCodeText: '"Your signature has been counted" (immediately)',
      f1QuoteCodeGloss: "No email confirmation link, no voter ID, and no fingerprint field sent.",
      f1Summary: "See the proof: exact submission code inside the page",
      f1Proof1:
        "In notifySignEndpoint(), the browser sends only {email, province, turnstileToken, clientTimestamp} to POST /api/sign.php — there is no client-side digital fingerprint payload, no full name, no voter ID, and no Overseas/OFW option. Likewise, the #website honeypot and 3-second formStartedAt timer in passedBotHeuristics() run only in browser JS and are not sent in the POST payload (only turnstileToken goes to the server).",
      f1Proof2:
        "Duplicate prevention in the browser is only a localStorage flag and a 365-day cookie (sara_impeachment_signed). (Note: the server still receives your IP/headers automatically, and we cannot inspect the private PHP server to see if it checks IPs or duplicate emails on the backend.)",

      f2Kicker: "Finding 2 · The Numbers & Scale",
      f2Title: "A live API exists — and its numbers equal 52% to 60% of entire voter rolls",
      f2Body:
        "Unlike convictsaranow.com, this site does not hardcode numbers in browser code—it pulls all 83 geographic figures (82 provinces + Metro Manila/NCR) from /api/counter.php, which add up cleanly to 18,063,530 (over 36 times its 500,000 goal). However, that API gives zero verifiable records, and those totals are equivalent to over half of all registered voters in Metro Manila, Batanes, and Cavite (without proving those voters signed).",
      f2TableCaption:
        "Claimed counts (/api/counter.php) vs. COMELEC May 2025 Voters & PSA 2024 Census",
      f2ColArea: "Area",
      f2ColClaimed: "Claimed on Site",
      f2ColVoters: "2025 Registered Voters",
      f2ColPctVoters: "% of Voters",
      f2ColPctPop: "% of Total Pop.",
      f2TotalLabel: "Total Philippines",
      f2Summary: "See the proof: API math, goal mismatch & May 2026 domain registration",
      f2Proof1:
        "At 10:18 PM PHT (26 minutes after a 9:52 PM screenshot showing 18,063,274), /api/counter.php returned 18,063,530 (+256). Every one of the 83 entries (82 provinces + NCR) is non-zero (minimum: Batanes at 8,002; maximum: Metro Manila at 3,930,103), and const GOAL = 500000 is exceeded by 36.13x.",
      f2Proof2:
        "Public WHOIS/RDAP records confirm impeachsaraduterte.com was registered May 10, 2026 via GoDaddy with owner identity masked by Domains By Proxy, LLC. In a Dec 14 post, Art Samaniego Jr. also noted an early 7.8M 4-day claim and traffic-rank gap vs. Inquirer.net; our audit relies strictly on primary technical evidence.",

      f3Kicker: "Finding 3 · Your Personal Data",
      f3Title: 'No Privacy Policy page, no Terms page, and a dismiss-only "I Agree" button',
      f3Body:
        "Under Philippine law (Data Privacy Act / RA 10173), political views are sensitive personal information requiring clear disclosure and accountability. Before typing your email and province, note three transparency and potential compliance concerns visible on the page:",
      f3Bullet1:
        "No standalone legal or organizer pages: While RA 10173 does not strictly mandate a URL named /privacy, there is no Privacy Policy page, Terms page, About page, named organization, or publicly displayed Data Protection Officer.",
      f3Bullet2:
        'The "I Agree" button only hides the banner: Clicking "I Agree" runs style.display=\'none\' — it records no consent timestamp, sends no consent flag to /api/sign.php, and does not block signing if ignored.',
      f3Bullet3:
        "Free Gmail privacy contact exposed in code: Data deletion requests go to juanlunacebu@gmail.com (hidden by Cloudflare in HTML, yet left in plain text inside the page's JavaScript).",
      f3Summary: "See the proof: #privacyNotice banner code & WHOIS proxy",
      f3Proof1:
        'The bottom banner (#privacyNotice) calls the campaign a "poll" and "your vote," and its button simply hides the div. Meanwhile, lockFormIfSigned() prints juanlunacebu@gmail.com in plain text inside the inline script.',
      f3Proof2:
        "These are transparency and potential compliance issues—not proven legal violations or proof of malicious intent. Only the National Privacy Commission (NPC) can rule on RA 10173 compliance.",

      f4Kicker: "Finding 4 · Balanced Security Note",
      f4Title: "Is the website malware or a phishing trap?",
      f4Body:
        "No malware, password-stealing code, or third-party advertising trackers were observed during our read-only inspection (though this is not a server-side security audit). It uses Cloudflare bot protection, Turnstile, and safe DOM rendering.",
      f4Body2:
        "However, observed HTTP responses behind Cloudflare omit Content-Security-Policy (CSP) and Strict-Transport-Security (HSTS) headers, and its email DNS settings use monitor-only DMARC (p=none) with unsigned DNSSEC.",
      f4Summary: "See the proof: server stack & security headers observed",
      f4Proof1:
        "Runs PHP 8.3.37 on LiteSpeed behind Cloudflare (ns: dora/tim.ns.cloudflare.com) with Let's Encrypt TLS, X-Frame-Options: SAMEORIGIN, nosniff, and textContent DOM rendering for province cards.",
      f4Proof2:
        "Observed responses behind Cloudflare for / and /api/counter.php lacked CSP and HSTS headers at capture time, and non-browser HTTP GET requests receive Cloudflare HTTP 403 (cf-mitigated: challenge).",

      scopeHeading: "What This Check Proves vs. What It Doesn't Claim",
      scopeProvesTitle: "What Is Proven",
      scopeProves1:
        "Signing counts immediately via POST /api/sign.php with zero email-inbox confirmation, voter checks, or digital fingerprint payload in client code (Turnstile/honeypot only filter bots).",
      scopeProves2:
        "/api/counter.php reports 18,063,530 (36.1× its 500K goal) across 82 provinces + NCR—equivalent to 26.4% of PH voters and 52%–60% in Metro Manila, Batanes, and Cavite—with zero public supporting records.",
      scopeProves3:
        'There are no standalone Privacy, Terms, or About pages; the "I Agree" button only hides a banner, and contact goes to juanlunacebu@gmail.com.',
      scopeProves4:
        "No malware or ad trackers were observed in the captured page, though observed HTTP responses behind Cloudflare omit CSP and HSTS headers.",
      scopeBoundsTitle: "What It Does Not Claim",
      scopeBounds1:
        "It does not prove how the PHP backend generated or stores the 18.06M count, nor prove operator intent—only that the figure remains unverified.",
      scopeBounds2:
        "It does not claim what hidden IP or email deduplication rules sign.php may or may not run on the private server.",
      scopeBounds3:
        "It does not issue a legal ruling under RA 10173—only the National Privacy Commission (NPC) can decide that.",
      scopeBounds4:
        "It is not a penetration test or audit of the site's private backend servers.",

      cmpHeading: "Side-by-Side Comparison (All 3 Sites)",
      cmpIntroBefore: "Compare all three campaign sites inspected on Dec 14, 2026: ",
      cmpIntroLink: "convictsaranow.com",
      cmpIntroMid: " and ",
      cmpIntroLink2: "tapangatmalasakit.org",
      cmpIntroAfter: ".",
      cmpCaption: "Factual comparison from Dec 14, 2026 read-only inspections",
      cmpColAspect: "Aspect",
      cmpRowAge: "Domain Registered",
      cmpRowTotal: "Claimed Headline Total",
      cmpRowOffsets: "Client-Side Offsets",
      cmpRowEmail: "Email Confirmation / Delivery",
      cmpRowPrivacy: "Privacy / Terms Pages",
      cmpRowContact: "Privacy Contact / Org",

      checkHeading: "Check It Yourself (No Coding Needed)",
      checkIntro:
        "Because impeachsaraduterte.com uses a Cloudflare browser check, open these in a normal browser tab rather than a plain link preview:",
      step1Title: "Open the site and pass Cloudflare once",
      step1Desc:
        'Look at the "Total Verified Signatures" number vs. the 500,000 goal bar, and notice there are no Privacy Policy, Terms, or About links anywhere on the page.',
      step1Link: "Open impeachsaraduterte.com",
      step2Title: "View the public counter JSON in the same browser",
      step2Desc:
        "After loading the site, open /api/counter.php in the same browser. You will see the total and all 83 geographic numbers (82 provinces + NCR, each already in the thousands to millions).",
      step2Link: "Open /api/counter.php",
      step3Title: "Check the domain registration date",
      step3Desc:
        "Open GoDaddy's public RDAP record directly in your browser to see the May 10, 2026 creation date and Domains By Proxy privacy shield.",
      step3Link: "Open GoDaddy RDAP Record",

      shareHeading: "Share This Fact Check",
      shareDesc:
        "Help friends and family understand what is behind the 18.06M counter before sharing or submitting personal information.",
      shareNative: "Share…",
      shareCopy: "Copy link",
      shareFb: "Share on Facebook",
      shareX: "Share on X",
      shareCopied:
        "Link copied! You can paste it into Messenger, Viber, or Facebook.",
      shareManual: "Copy this link: ",

      footerEthics:
        "How this check was done: 100% read-only inspection of public DNS/WHOIS/RDAP records and a sanitized browser capture (with all session cookies stripped). Zero forms were submitted and no Cloudflare gates were bypassed.",
      devCta:
        "For Developers & Journalists: View Full Technical Report, Verifier Script & Evidence on GitHub →"
    },

    taglish: {
      brandTag: "Public Fact Check",
      pillBadge: "Fact Check · Kuha noong Dec 14, 2026",
      heroTitle:
        '18.06 million "verified signatures" ang claim — pero zero ang email verification steps sa code nila.',
      heroSub:
        "Chineck namin ang public page code, live counter feed, at domain records ng impeachsaraduterte.com nang hindi nag-submit ng form at hindi nag-bypass ng security. Ito ang dapat malaman ng bawat visitor.",
      cardShownLabel: 'Claim na "Total Verified Signatures"',
      cardShownCaption: "36.1× ng 500,000 goal (walang public proof)",
      cardStepsLabel: "Email / Voter Verification Steps",
      cardStepsCaption: "Binibilang agad pagka-submit; walang Privacy/Terms page",
      analogyBanner:
        "Katumbas ng 60.2% ng registered voters sa Cavite at 42.3% ng buong populasyon ng Batanes (pati mga bata) ang claimed counts nila — nang walang email confirmation.",
      scaleTitle: "Claimed counts katumbas ng % ng COMELEC May 2025 registered voters",
      scalePhName: "Buong Pilipinas",
      snapshotNote:
        "Kinuha ang numbers noong Dec 14, 2026, 10:18 PM PH Time (14:18 UTC) gamit ang normal browser session sa likod ng Cloudflare. Basehan: COMELEC May 2025 voters at PSA 2024 Census.",

      findingsHeading: "4 Bagay na Dapat Mong Malaman",

      f1Kicker: "Finding 1 · Walang Email o Voter-ID Check",
      f1Title: '"Verified" at "vetted" daw — pero binibilang agad nang walang inbox check',
      f1Body:
        'Nakalagay sa banner na "Total Verified Signatures" at sa baba ng form: "Our system captures your IP Address, digital fingerprint as part of the signature validation process. All signatures are vetted and performed by an actual human being." Pero panlaban lang sa bots ang Turnstile, honeypot, at 3-second timer—email format lang ang chine-check sa browser, binibilang agad pagka-submit, at walang digital fingerprint na ipinapadala.',
      f1QuoteClaimLang: "Sinasabi ng Page sa Visitors",
      f1QuoteClaimText: '"Total Verified Signatures … All signatures are vetted"',
      f1QuoteClaimGloss: "May IP + digital fingerprint validation daw.",
      f1QuoteCodeLang: "Totoong Ginagawa ng Code",
      f1QuoteCodeText: '"Your signature has been counted" (agad-agad)',
      f1QuoteCodeGloss: "Walang email confirmation link, walang voter ID, at walang fingerprint field.",
      f1Summary: "Tingnan ang proof: mismong submission code sa loob ng page",
      f1Proof1:
        "Sa notifySignEndpoint(), {email, province, turnstileToken, clientTimestamp} lang ang ipinapadala ng browser sa POST /api/sign.php — walang client-side digital fingerprint payload, walang buong pangalan, walang voter ID, at walang Overseas/OFW option. Gayundin, client-side lang ang #website honeypot at 3-second formStartedAt timer sa passedBotHeuristics() at hindi kasama sa POST payload (tanging turnstileToken lang ang ipinapadala sa server).",
      f1Proof2:
        "Browser-only lang ang duplicate lock sa frontend: localStorage flag at 365-day cookie (sara_impeachment_signed). (Note: nakikita pa rin ng server ang IP/headers mo automatic, at hindi natin masilip ang private PHP server kung may IP o duplicate email check sa backend.)",

      f2Kicker: "Finding 2 · Ang Numbers at Scale",
      f2Title: "May live API sila — at katumbas ng 52% hanggang 60% ng buong voter roll ang bilang",
      f2Body:
        "Hindi gaya ng convictsaranow.com, walang hardcoded offsets sa browser code nito—kinukuha lahat ng 83 entries (82 provinces + Metro Manila/NCR) sa /api/counter.php, na eksaktong 18,063,530 ang total (lampas 36× sa 500,000 goal). Pero walang public records o verification logs sa API, at katumbas ng mahigit kalahati ng registered voters sa Metro Manila, Batanes, at Cavite ang bilang (nang hindi napapatunayang voters nga ang nag-sign).",
      f2TableCaption:
        "Claimed counts (/api/counter.php) vs. COMELEC May 2025 Voters & PSA 2024 Census",
      f2ColArea: "Lugar",
      f2ColClaimed: "Claim sa Site",
      f2ColVoters: "2025 Registered Voters",
      f2ColPctVoters: "% ng Voters",
      f2ColPctPop: "% ng Buong Pop.",
      f2TotalLabel: "Buong Pilipinas",
      f2Summary: "Tingnan ang proof: API math, goal mismatch & May 2026 domain registration",
      f2Proof1:
        "Noong 10:18 PM PHT (26 minutes pagkatapos ng 9:52 PM screenshot na may 18,063,274), nagbalik ang /api/counter.php ng 18,063,530 (+256). Lahat ng 83 entries (82 provinces + NCR) ay may bilang na (pinakamababa: Batanes na 8,002; pinakamataas: Metro Manila na 3,930,103), at 36.13x lampas sa const GOAL = 500000.",
      f2Proof2:
        "Kinukumpirma ng WHOIS/RDAP na na-register ang impeachsaraduterte.com noong May 10, 2026 sa GoDaddy at naka-hide ang owner sa Domains By Proxy, LLC. Nabanggit din ni Art Samaniego Jr. sa Dec 14 post niya ang 7.8M 4-day claim at traffic-rank gap vs. Inquirer.net; nakabase lang ang audit namin sa primary technical evidence.",

      f3Kicker: "Finding 3 · Personal Data Mo",
      f3Title: 'Walang Privacy Policy page, walang Terms page, at display-only ang "I Agree"',
      f3Body:
        "Sa ilalim ng Data Privacy Act (RA 10173), sensitive personal information ang political views na nangangailangan ng malinaw na disclosure at accountability. Bago mag-type ng email at province, pansinin ang tatlong transparency at potential compliance concerns na ito:",
      f3Bullet1:
        "Walang standalone legal o organizer pages: Kahit hindi naman mandatory sa batas ang exact URL na /privacy, walang Privacy Policy page, Terms page, About page, pangalan ng organization, o public Data Protection Officer.",
      f3Bullet2:
        'Nagha-hide lang ng banner ang "I Agree": Pag pinindot mo ang "I Agree", style.display=\'none\' lang ang ginagawa nito — walang nire-record na consent at walang ipinapadalang consent flag sa /api/sign.php.',
      f3Bullet3:
        "Free Gmail ang privacy contact at naka-plain text sa JS: Sa juanlunacebu@gmail.com pinapapunta ang data concerns (tinago ng Cloudflare sa HTML, pero naiwang plain text sa JavaScript ng page).",
      f3Summary: "Tingnan ang proof: #privacyNotice banner code & WHOIS proxy",
      f3Proof1:
        'Tinatawag ng bottom banner (#privacyNotice) ang campaign na "poll" at "your vote," at hinahide lang ng button nito ang div. Samantala, naka-plain text ang juanlunacebu@gmail.com sa lockFormIfSigned() sa inline script.',
      f3Proof2:
        "Mga transparency at potential compliance issues ito—hindi awtomatikong patunay ng illegal activity o malware. Ang National Privacy Commission (NPC) lang ang may authority mag-decide sa ilalim ng RA 10173.",

      f4Kicker: "Finding 4 · Patas na Security Note",
      f4Title: "Malware o phishing trap ba ang website?",
      f4Body:
        "Walang nakitang malware, password-stealing script, o third-party ad trackers sa aming read-only check (pero hindi ito full server-side security audit). Gumagamit ito ng Cloudflare bot protection, Turnstile, at safe DOM rendering.",
      f4Body2:
        "Gayunpaman, kulang ng Content-Security-Policy (CSP) at Strict-Transport-Security (HSTS) headers ang observed HTTP responses sa likod ng Cloudflare, at naka-monitor-only DMARC (p=none) at unsigned DNSSEC ang domain.",
      f4Summary: "Tingnan ang proof: server stack & security headers na nakita",
      f4Proof1:
        "Gumagamit ng PHP 8.3.37 sa LiteSpeed sa likod ng Cloudflare (ns: dora/tim.ns.cloudflare.com) na may Let's Encrypt TLS, X-Frame-Options: SAMEORIGIN, nosniff, at textContent DOM rendering.",
      f4Proof2:
        "Walang CSP at HSTS headers sa observed responses sa likod ng Cloudflare para sa / at /api/counter.php noong na-capture, at HTTP 403 Cloudflare challenge ang nakukuha ng non-browser requests.",

      scopeHeading: "Ano ang Napatunayan vs. Hindi Sinasabi ng Check na Ito",
      scopeProvesTitle: "Ano ang Napatunayan",
      scopeProves1:
        "Binibilang agad ang submission sa POST /api/sign.php nang walang email-inbox confirmation, voter check, o digital fingerprint payload sa client code (pang-bot filter lang ang Turnstile at honeypot).",
      scopeProves2:
        "Nagre-report ang /api/counter.php ng 18,063,530 (36.1× ng 500K goal) sa 82 provinces + NCR—katumbas ng 26.4% ng PH voters at 52%–60% sa Metro Manila, Batanes, at Cavite—nang walang public proof.",
      scopeProves3:
        'Walang standalone Privacy, Terms, o About pages; nagha-hide lang ng banner ang "I Agree" button, at juanlunacebu@gmail.com ang contact.',
      scopeProves4:
        "Walang nakitang malware o ad trackers sa na-capture na page, bagaman kulang ng CSP at HSTS headers ang observed HTTP responses sa likod ng Cloudflare.",
      scopeBoundsTitle: "Ano ang Hindi Sinasabi Nito",
      scopeBounds1:
        "Hindi nito pinapatunayan kung paano ginawa o sino ang naglagay ng 18.06M sa PHP backend—ang malinaw lang, nananatiling unverified ang bilang.",
      scopeBounds2:
        "Hindi nito sinasabi kung may server-side IP o email deduplication rules ang sign.php sa private server.",
      scopeBounds3:
        "Hindi ito nagbibigay ng legal ruling sa RA 10173—National Privacy Commission (NPC) lang ang pwedeng mag-decide noon.",
      scopeBounds4:
        "Hindi ito penetration test o audit ng private backend servers ng site.",

      cmpHeading: "Kapag pinagtabi ang tatlong sites",
      cmpIntroBefore: "Tingnan din ang dalawa pang site na chineck noong Dec 14, 2026: ",
      cmpIntroLink: "convictsaranow.com",
      cmpIntroMid: " at ",
      cmpIntroLink2: "tapangatmalasakit.org",
      cmpIntroAfter: ".",
      cmpCaption: "Factual comparison mula sa Dec 14, 2026 read-only inspections",
      cmpColAspect: "Detalye",
      cmpRowAge: "Kailan Ni-register",
      cmpRowTotal: "Claim na Total",
      cmpRowOffsets: "Hardcoded sa JS?",
      cmpRowEmail: "Email Confirmation / Delivery",
      cmpRowPrivacy: "Privacy / Terms Pages",
      cmpRowContact: "Privacy Contact / Org",

      checkHeading: "I-check Mismo (Walang Coding)",
      checkIntro:
        "Dahil may Cloudflare browser check ang impeachsaraduterte.com, buksan ang mga link na ito sa normal browser tab:",
      step1Title: "Buksan ang site at lampasan ang Cloudflare check",
      step1Desc:
        'Tingnan ang "Total Verified Signatures" laban sa 500,000 goal bar, at pansining walang Privacy Policy, Terms, o About links sa buong page.',
      step1Link: "Buksan ang impeachsaraduterte.com",
      step2Title: "Tingnan ang public counter JSON sa parehong browser",
      step2Desc:
        "Pagkabukas ng site, i-load ang /api/counter.php sa parehong browser. Makikita mo ang total at lahat ng 83 geographic counts (82 provinces + NCR).",
      step2Link: "Buksan ang /api/counter.php",
      step3Title: "Tingnan kung kailan ni-register ang domain",
      step3Desc:
        "Buksan ang public GoDaddy RDAP record sa browser mo para makita ang May 10, 2026 registration date at Domains By Proxy privacy shield.",
      step3Link: "Buksan ang GoDaddy RDAP Record",

      shareHeading: "I-share Itong Fact Check",
      shareDesc:
        "Para makita ng iba kung ano ang nasa likod ng 18.06M counter bago mag-share o magbigay ng personal info.",
      shareNative: "Share…",
      shareCopy: "Copy link",
      shareFb: "Share sa Facebook",
      shareX: "Share sa X",
      shareCopied:
        "Na-copy na ang link! Pwede mo nang i-paste sa Messenger, Viber, o Facebook.",
      shareManual: "I-copy itong link: ",

      footerEthics:
        "Paano ito ginawa: 100% read-only checking lang ng public DNS/WHOIS/RDAP records at sanitized browser capture (tinanggal lahat ng cookies). Walang form na sinubmit at walang Cloudflare gate na binypass.",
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
        ? "impeachsaraduterte.com fact check: 18.06M ang claim, pero zero email verification steps sa code nila at walang Privacy/Terms page."
        : "impeachsaraduterte.com fact check: 18.06M claimed with zero email confirmation steps in its code and no Privacy/Terms pages.";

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
          : target === "tapang"
            ? "../tapangatmalasakit/"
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
          ? "impeachsaraduterte.com — 18.06M vs. Zero Email Verification"
          : "impeachsaraduterte.com — 18.06M Claimed vs. 0 Email Verification Steps";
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
