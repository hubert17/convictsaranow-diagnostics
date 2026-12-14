(() => {
  "use strict";

  const PAGE_URL = "https://hubert17.github.io/convictsaranow-diagnostics/";

  const COPY = {
    en: {
      brandTag: "Public Fact Check",
      pillBadge: "Fact Check · Dec 14, 2026 Snapshot",
      heroTitle:
        'The website shows 24.9 million "verified signatures" — its own database only has 7,941.',
      heroSub:
        "We checked the public numbers and page files of convictsaranow.com without submitting any form. Here is what everyday visitors need to know in plain language.",
      cardShownLabel: "Shown on English Homepage",
      cardShownCaption: 'Labeled "Total Verified Signatures"',
      cardRealLabel: "Real Online Signups in Database",
      cardRealCaption: "Confirmed on the website (0.03%)",
      analogyBanner:
        "Out of every 3,136 signatures shown, only 1 came from the website.",
      ratioTitle: "Where the 24,902,994 number comes from (drawn to scale)",
      ratioBarText: "99.97% pre-filled / manual count (24,895,053)",
      ratioLegendRed: "Pre-filled / organizer tally: 24,895,053 (99.97%)",
      ratioLegendGreen: "Real online signups: 7,941 (0.03%)",
      snapshotNote:
        "Numbers captured Dec 14, 2026 at 8:25 PM Philippine Time (12:25 UTC) directly from the site's public data feeds.",

      findingsHeading: "4 Things Every Visitor Should Know",

      f1Kicker: "Finding 1 · The Numbers",
      f1Title: "Where did the other 24.89 million come from?",
      f1Body:
        "Almost all of the 24.9 million count comes from fixed starting numbers written directly into the website's page files—not from people filling out the online form. The real online database only adds a small number on top of that starting baseline.",
      f1TableCaption: "Regional numbers shown on /petition vs. real online signups",
      f1ColRegion: "Region",
      f1ColShown: "Shown on Site",
      f1ColReal: "Real Online Signups",
      f1ColPrefilled: "Pre-filled Starting Number",
      f1SumLabel: "Total (4 Regions)",
      f1SumNote:
        "Notice a second mismatch: the 4 regional cards add up to 24,901,497, while the big number at the top of the same page shows 24,902,994 — a 1,497 gap that does not match.",
      f1Summary: "See the proof: exact starting numbers inside the website",
      f1Proof1:
        "Inside the website's public page file (1qeud3r8ch41g.js), fixed starting baselines are stored for each region: Luzon (14,770,797), Visayas (6,033,939), Mindanao (3,441,987), and Overseas (646,833) — adding up to 24,893,556.",
      f1Proof2:
        "Every 5 seconds, your browser fetches the real confirmed online counts from /api/public/stats (totaling 7,941) and adds them on top of those fixed starting numbers.",

      f2Kicker: "Finding 2 · Hidden Label Switch",
      f2Title: "English and Tagalog say two different things",
      f2Body:
        "When the site is viewed in English, it presents the 24.9M number as verified signatures. When you switch the exact same page to Tagalog, the label admits that it is a manual organizer tally plus online signups.",
      f2QuoteEnLang: "English Homepage Shows",
      f2QuoteEnText: '"Total Verified Signatures"',
      f2QuoteEnGloss: "Gives the impression all 24.9M were verified online.",
      f2QuoteTlLang: "Tagalog Version of Same Box",
      f2QuoteTlText: '"Tala ng tagapag-organisa + mga nagpatala online"',
      f2QuoteTlGloss: 'Means: "Organizer\'s tally + online registrants."',
      f2Summary: "See the proof: both lines sit side-by-side in the same file",
      f2Proof1:
        'Another Tagalog label in the exact same code block reads "Manu-manong bilang na iniulat ng tagapag-organisa" ("Manual count reported by the organizer").',
      f2Proof2:
        'Even the website\'s own internal data address is literally named /api/public/reported-signup-total and the regional box is tagged id="reported-hand-count".',

      f3Kicker: "Finding 3 · Your Personal Data",
      f3Title: "Should you enter your name and email?",
      f3Body:
        "Before typing your full name, email address, and province, keep three practical facts in mind:",
      f3Bullet1:
        'Its own Terms page says collection is NOT authorized yet: Even though the signup form is currently open, the site\'s /terms page still warns: "The petition is currently closed and this draft does not authorize signature collection."',
      f3Bullet2:
        'No clear organization behind it: The organizer is listed only by initials ("DPM") with a free Gmail contact (newsph2000@gmail.com), and there is no About page.',
      f3Bullet3:
        "Brand-new anonymous domain: convictsaranow.com was registered just 3 days earlier (Dec 11, 2026) with the owner's identity hidden behind a privacy proxy.",
      f3Summary: "See the proof: archived Terms & Privacy details",
      f3Proof1:
        "On /api/public/settings, the site reports status: open and launchReady: true. Yet on /terms (still live and listed in sitemap.xml), a red banner states: \"Draft terms awaiting organizer and legal review.\"",
      f3Proof2:
        "Under Philippine law (Data Privacy Act / RA 10173), political views are considered sensitive personal information that require clear, finalized legal consent and an identifiable data controller.",

      f4Kicker: "Finding 4 · Balanced Technical Verdict",
      f4Title: "To be fair: Is the website a scam or virus?",
      f4Body:
        "No. From a technical security check, convictsaranow.com is a real, properly built website—not malware or a password-stealing page. It uses modern hosting, strict browser security protections, anti-bot verification, and zero ad trackers.",
      f4Body2:
        "The concern is not hackers or viruses. The concern is how a pre-filled 24.89M baseline is labeled as 'verified signatures' in English, and why the site is collecting personal details while its own Terms page still says it is an unauthorized draft.",
      f4Summary: "See the proof: what the site gets right technically",
      f4Proof1:
        "Built on Next.js and Vercel with HTTPS encryption, strict Content-Security-Policy headers, Cloudflare Turnstile anti-bot checks, and zero third-party ad or analytics trackers.",
      f4Proof2:
        "Email verification only checks that someone can open an email inbox—it does not check voter registration, real identity, or prevent one person from using multiple email addresses.",

      checkHeading: "Check It Yourself on Your Phone (No Coding Needed)",
      checkIntro:
        "You don't need to take our word for it. Tap any of the 3 official links on convictsaranow.com below:",
      step1Title: "Switch the site's own language button",
      step1Desc:
        'Open the homepage and tap "EN / TL" in the top corner. Watch "Total Verified Signatures" change into the Tagalog organizer-tally label.',
      step1Link: "Open convictsaranow.com",
      step2Title: "View the live online database numbers",
      step2Desc:
        "Open this public link directly in Safari or Chrome. You will see four plain numbers (Luzon, Visayas, Mindanao, Overseas) in the thousands—not millions.",
      step2Link: "Open /api/public/stats",
      step3Title: "Read their own Terms page",
      step3Desc:
        'Read the notice at the top and bottom saying the petition is closed, still a draft, and "does not authorize signature collection."',
      step3Link: "Open convictsaranow.com/terms",

      shareHeading: "Share This Fact Check",
      shareDesc:
        "Help friends and family check what's behind the 24.9M counter before sharing or entering personal info.",
      shareNative: "Share…",
      shareCopy: "Copy link",
      shareFb: "Share on Facebook",
      shareX: "Share on X",
      shareCopied: "Link copied! You can paste it into Messenger, Viber, or Facebook.",
      shareManual: "Copy this link: ",

      footerEthics:
        "How this check was done: 100% read-only inspection of public pages and public data feeds that every visitor's browser loads automatically. Zero forms were submitted and no private systems were touched.",
      devCta:
        "For Developers & Journalists: View Full Technical Report, Script & Evidence on GitHub →"
    },

    taglish: {
      brandTag: "Public Fact Check",
      pillBadge: "Fact Check · Kuha noong Dec 14, 2026",
      heroTitle:
        '24.9 million ang nakalagay na "verified signatures" — pero 7,941 lang ang nasa online database nila.',
      heroSub:
        "Chineck namin ang public numbers at page files ng convictsaranow.com nang hindi nag-submit ng kahit anong form. Ito ang simple at malinaw na paliwanag para sa lahat.",
      cardShownLabel: "Nakalagay sa English Homepage",
      cardShownCaption: 'May label na "Total Verified Signatures"',
      cardRealLabel: "Totoong Online Signups sa Database",
      cardRealCaption: "Confirmed galing sa website (0.03%)",
      analogyBanner:
        "Sa bawat 3,136 na signatures na nakikita mo, 1 lang ang totoong galing sa website.",
      ratioTitle: "Saan galing ang 24,902,994? (actual scale)",
      ratioBarText: "99.97% pre-filled / manual count (24,895,053)",
      ratioLegendRed: "Pre-filled / tally ng organizer: 24,895,053 (99.97%)",
      ratioLegendGreen: "Totoong online signups: 7,941 (0.03%)",
      snapshotNote:
        "Kinuha ang numbers noong Dec 14, 2026, 8:25 PM PH Time (12:25 UTC) direkta mula sa public data ng website.",

      findingsHeading: "4 Bagay na Dapat Mong Malaman",

      f1Kicker: "Finding 1 · Ang Numbers",
      f1Title: "Saan galing ang natitirang 24.89 million?",
      f1Body:
        "Halos lahat ng 24.9 million ay galing sa fixed starting numbers na nakasulat na mismo sa page code ng website—hindi galing sa mga taong nag-sign online. Dinadagdagan lang ng konting online signups yung malaking starting number na yon.",
      f1TableCaption: "Bilang bawat region sa /petition vs. totoong online signups",
      f1ColRegion: "Region",
      f1ColShown: "Nakalagay sa Site",
      f1ColReal: "Totoong Online Signups",
      f1ColPrefilled: "Pre-filled Starting Number",
      f1SumLabel: "Total (4 Regions)",
      f1SumNote:
        "May isa pang hindi tugma: pag pinag-add mo yung 4 regions, 24,901,497 lang ang total—pero 24,902,994 ang nakalagay sa taas ng mismong page (may 1,497 na kulang).",
      f1Summary: "Tingnan ang proof: fixed starting numbers sa loob ng website",
      f1Proof1:
        "Sa public file ng website (1qeud3r8ch41g.js), may nakasulat nang fixed starting baseline bawat region: Luzon (14,770,797), Visayas (6,033,939), Mindanao (3,441,987), at Overseas (646,833) — 24,893,556 ang total.",
      f1Proof2:
        "Every 5 seconds, kumukuha ang browser ng live online count sa /api/public/stats (7,941 total) at idinadagdag lang ito sa fixed starting numbers.",

      f2Kicker: "Finding 2 · Magkaibang Label",
      f2Title: "Magkaiba ang sinasabi ng English at Tagalog",
      f2Body:
        "Sa English version, parang lahat ng 24.9M ay verified online signatures. Pero pag pinindot mo yung Tagalog toggle sa mismong page, iba ang sinasabi—inaamin doon na manual tally lang ito ng organizer plus online signups.",
      f2QuoteEnLang: "Nakalagay sa English Homepage",
      f2QuoteEnText: '"Total Verified Signatures"',
      f2QuoteEnGloss: "Parang lahat ng 24.9M ay verified online.",
      f2QuoteTlLang: "Nakalagay sa Tagalog ng Parehong Box",
      f2QuoteTlText: '"Tala ng tagapag-organisa + mga nagpatala online"',
      f2QuoteTlGloss: 'Ibig sabihin: "Organizer\'s tally + online signups."',
      f2Summary: "Tingnan ang proof: magkatabi lang ang dalawang linya sa file",
      f2Proof1:
        'May isa pang Tagalog label sa parehong code na nagsasabing: "Manu-manong bilang na iniulat ng tagapag-organisa."',
      f2Proof2:
        'Pati yung internal data link ng website ay pinangalanang /api/public/reported-signup-total at ang regional box ay may tag na id="reported-hand-count".',

      f3Kicker: "Finding 3 · Personal Data Mo",
      f3Title: "Safe bang ilagay ang pangalan at email mo?",
      f3Body:
        "Bago ka mag-type ng buong pangalan, email, at province mo, tingnan muna ang tatlong bagay na ito:",
      f3Bullet1:
        'Sabi ng sarili nilang Terms page, HINDI pa authorized kumuha ng signatures: Kahit bukas na yung form, nakalagay pa rin sa /terms page nila: "The petition is currently closed and this draft does not authorize signature collection."',
      f3Bullet2:
        'Walang malinaw na organization sa likod nito: Initials lang na "DPM" ang nakalagay na organizer, free Gmail (newsph2000@gmail.com) ang privacy email, at walang About page.',
      f3Bullet3:
        "3 days old lang at naka-hide ang owner ng domain: Ni-register ang convictsaranow.com noong Dec 11, 2026 lang, at nakatago ang may-ari sa privacy proxy.",
      f3Summary: "Tingnan ang proof: naka-save na Terms & Privacy details",
      f3Proof1:
        'Sa /api/public/settings, naka-open na yung status at launchReady: true. Pero sa /terms page nila (na naka-live pa rin), may pulang warning: "Draft terms awaiting organizer and legal review."',
      f3Proof2:
        "Sa ilalim ng Data Privacy Act (RA 10173), sensitive personal information ang political opinion—kaya kailangan malinaw ang legal consent at kung sino talaga ang may hawak ng data.",

      f4Kicker: "Finding 4 · Patas na Technical Check",
      f4Title: "Scam o virus ba yung website?",
      f4Body:
        "Hindi. Sa technical security check, legit na web app ang convictsaranow.com—hindi siya virus o phishing page na nagnanakaw ng password. Maayos ang pagkakagawa, may security headers, anti-bot check, at walang ad trackers.",
      f4Body2:
        "Ang totoong issue ay hindi hackers o malware. Ang issue ay kung paano nila nilagyan ng label na 'verified signatures' sa English yung 24.89M pre-filled baseline, at bakit nangongolekta sila ng personal info habang draft pa lang daw yung Terms nila.",
      f4Summary: "Tingnan ang proof: ano yung maayos sa website technically",
      f4Proof1:
        "Naka-host ito sa Vercel gamit ang Next.js, may HTTPS, mahigpit na browser security rules, Cloudflare Turnstile anti-bot check, at walang third-party ad trackers.",
      f4Proof2:
        "Ang email confirmation ay nagche-check lang kung may access ka sa inbox—hindi ito nagve-verify ng voter registration, totoong identity, o kung isang tao lang ang gumamit ng maraming email.",

      checkHeading: "I-check Mismo sa Phone Mo (Walang Coding)",
      checkIntro:
        "Hindi mo kailangang maniwala lang sa amin. I-tap lang itong 3 official links sa convictsaranow.com:",
      step1Title: "Pindutin ang language switch ng site",
      step1Desc:
        'Buksan ang homepage at i-tap ang "EN / TL" sa taas. Makikita mong magbabago ang "Total Verified Signatures" papunta sa organizer tally label.',
      step1Link: "Buksan ang convictsaranow.com",
      step2Title: "Tingnan ang totoong online database numbers",
      step2Desc:
        "Buksan itong public link sa Safari o Chrome. Makikita mo ang 4 numbers (Luzon, Visayas, Mindanao, Overseas) na libo-libo lang—hindi milyon-milyon.",
      step2Link: "Buksan ang /api/public/stats",
      step3Title: "Basahin ang sarili nilang Terms page",
      step3Desc:
        'Basahin ang notice sa taas at baba na nagsasabing closed pa raw ang petition, draft pa lang, at "does not authorize signature collection."',
      step3Link: "Buksan ang convictsaranow.com/terms",

      shareHeading: "I-share Itong Fact Check",
      shareDesc:
        "Para makita ng iba kung ano ang totoong nasa likod ng 24.9M counter bago mag-share o magbigay ng personal info.",
      shareNative: "Share…",
      shareCopy: "Copy link",
      shareFb: "Share sa Facebook",
      shareX: "Share sa X",
      shareCopied: "Na-copy na ang link! Pwede mo nang i-paste sa Messenger, Viber, o Facebook.",
      shareManual: "I-copy itong link: ",

      footerEthics:
        "Paano ito ginawa: 100% read-only checking lang ng public pages at public data na automatic na dina-download ng browser mo. Walang form na sinubmit at walang private system na pinakialaman.",
      devCta:
        "Para sa Developers & Journalists: Tingnan ang Full Technical Report, Script & Evidence sa GitHub →"
    }
  };

  let currentLang = "en";

  const langButtons = Array.from(document.querySelectorAll("[data-lang-btn]"));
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
        ? "convictsaranow.com fact check: 24.9M ang nakalagay, pero 7,941 lang ang nasa online database nila."
        : "convictsaranow.com fact check: 24.9M shown vs. 7,941 real online signatures in its own database.";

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
          ? "convictsaranow.com — 24.9M vs. 7,941 Online Signups"
          : "convictsaranow.com — 24.9M Shown vs. 7,941 Real Online Signatures";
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
})();
