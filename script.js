/* ==========================================================================
   He Had No Crown — Live Interactive Christmas Card (v4)
   Features:
     1. Bilingual English & Telugu letter with bold crimson Christ highlights
     2. Human-paced typewriter engine (handles inline <strong> tokens cleanly)
     3. True stroke-by-stroke SVG calligraphy signature animation + live nib dot
     4. Multi-plane interactive snowfall BEHIND the note (zero snow on the text)
     5. Dynamic zero-scroll auto-fit scaling (binary search largest crisp scale)
     6. Right-side vertically stacked controls (no keyboard shortcuts bound)
   ========================================================================== */

(() => {
  "use strict";

  // [[...]] marks explicit mentions of Christ / Jesus Christ (క్రీస్తు / యేసు క్రీస్తు)
  // rendered live in bold crimson (#9c1c29)
  const CONTENT = {
    en: {
      htmlLang: "en",
      pageTitle: "He Had No Crown — A Christmas Letter",
      switchBtnCode: "తె",
      switchBtnLabel: "తెలుగు",
      switchAria: "Switch to Telugu",
      toastSwitched: "Language: English",
      toastReplay: "Replaying letter",
      toastFull: "Showing full letter",
      toastSpeed: (l) => `Speed: ${l}`,
      toastFontSize: (l) => `Text size: ${l}`,
      toastSnow: (l) => (l ? `Snow: ${l}` : "Snow paused"),
      toastMusic: (on) => (on ? "Music: On (looping)" : "Music: Off"),
      toastMusicMissing: "Add assets/music.mp3 to enable music",
      playLabel: "Play",
      pauseLabel: "Pause",
      resumeLabel: "Resume",
      replayLabel: "Replay",
      fullLabel: "Full",
      speedTextLabel: "Speed",
      fontSizeLabel: "Size",
      musicOnLabel: "On",
      musicOffLabel: "Off",
      shareLabel: "Share",
      photoLabel: "Photo",
      toastCopied: "Link copied!",
      toastPhotoSaving: "Capturing snapshot\u2026",
      toastPhotoSaved: "Snapshot downloaded!",
      toastPhotoFail: "Could not capture snapshot",
      sigAria: "Arnold Sujan Katru",
      snowLabels: { gentle: "Snow", flurry: "Flurry", off: "Off" },
      title: [
        "He had no crown, yet He was the",
        "King of Heaven and Earth."
      ],
      paragraphs: [
        "[[He]] was a man who came among us, not to be served, but to serve; not to stand apart from our suffering, but to experience it alongside us, understanding our pains, our sorrows, our weaknesses, and our afflictions. And we should pause for a moment and turn our thoughts to [[Christ]] [[Himself]].",
        "A prince\u2019s birth is celebrated with grandeur, but this [[Babe]] had no crib to sleep in and no house to dwell in.",
        "Mary and Joseph welcomed [[Him]] in the humblest of circumstances. Perhaps they could not yet comprehend the magnitude of what had just happened.",
        "But the signs began to show.",
        "Wise men travelled from afar, bringing gifts and bowing before [[Him]], and the people who called [[Him]] the [[Messiah]] marked the crowning of a true [[King]], a true [[Savior]], and a true [[Redeemer]]. [[The One]] who could not withstand the death of someone close to [[Him]] wept and prayed to the Father in Heaven to resurrect Lazarus from the dead. And yet, this same [[Babe of Bethlehem]] knew what lay ahead of [[Him]].",
        "[[He]] knew that one day, many who welcomed [[Him]] would turn away. [[He]] knew that [[He]] would be rejected, betrayed, and left to suffer alone. [[He]] knew that victory over death and the grave would come at an unimaginable cost of [[Him]] bleeding from every pore suffering every sin, every sorrow, every pain, and every affliction of humanity and Yet every joy which ever was created by [[Him]] now inflicted upon [[him]], And O\u2019 how merciful [[He]] was to drink from the bitter cup to know how to succor us fully.",
        "By paying the price of sin and death, [[He]] owned us, and by giving up our sins, we can owe [[Him]].",
        "The birth of [[Christ]] is silent, warm, and precise, and it is for you, from your loving Heavenly Father.",
        "I share these things in the glorious name of [[Jesus Christ]]. Amen.",
        "If you are reading this letter, I just want you to know that you are someone I have cared for, loved, and been blessed to associate with through [[Christ]]. I wish you a very, very Merry Christmas."
      ]
    },
    te: {
      htmlLang: "te",
      pageTitle: "ఆయనకు కిరీటం లేదు — క్రిస్మస్ లేఖ",
      switchBtnCode: "EN",
      switchBtnLabel: "English",
      switchAria: "Switch to English",
      toastSwitched: "భాష: తెలుగు",
      toastReplay: "లేఖ మళ్లీ ప్రారంభమవుతోంది",
      toastFull: "పూర్తి లేఖ చూపుతున్నాం",
      toastSpeed: (l) => `వేగం: ${l}`,
      toastFontSize: (l) => `అక్షర సైజు: ${l}`,
      toastSnow: (l) => (l ? `మంచు: ${l}` : "మంచు ఆపబడింది"),
      toastMusic: (on) => (on ? "సంగీతం: ఆన్ (లూప్)" : "సంగీతం: ఆఫ్"),
      toastMusicMissing: "సంగీతం కోసం assets/music.mp3 జోడించండి",
      playLabel: "ప్లే",
      pauseLabel: "ఆపు",
      resumeLabel: "కొనసాగించు",
      replayLabel: "మళ్లీ",
      fullLabel: "పూర్తి",
      speedTextLabel: "వేగం",
      fontSizeLabel: "సైజు",
      musicOnLabel: "ఆన్",
      musicOffLabel: "ఆఫ్",
      shareLabel: "షేర్",
      photoLabel: "ఫోటో",
      toastCopied: "లింక్ కాపీ చేయబడింది!",
      toastPhotoSaving: "ఫోటో సేవ్ అవుతోంది\u2026",
      toastPhotoSaved: "ఫోటో డౌన్‌లోడ్ అయింది!",
      toastPhotoFail: "ఫోటో తీయడం కుదరలేదు",
      sigAria: "ఆర్నాల్డ్ సుజాన్ కట్రు",
      snowLabels: { gentle: "మంచు", flurry: "తుఫాను", off: "ఆఫ్" },
      title: [
        "ఆయనకు కిరీటం లేదు, అయినా ఆయన",
        "పరలోక భూలోకాలకు రాజు."
      ],
      paragraphs: [
        "[[ఆయన]] సేవ పొందుటకు కాదు, సేవ చేయుటకు మన మధ్యకు వచ్చిన మనిషి; మన బాధలకు దూరంగా నిలబడటానికి కాదు, మన వేదనలను, దుఃఖాలను, బలహీనతలను, శ్రమలను అర్థం చేసుకుంటూ మనతో పాటు వాటిని అనుభవించడానికి వచ్చినవాడు. ఒక్క క్షణం ఆగి మన ఆలోచనలను [[క్రీస్తు]] వైపే మళ్లించాలి.",
        "ఒక రాజకుమారుని జన్మ వైభవంగా జరుపుకుంటారు, కానీ ఈ [[శిశువు]]కు పడుకోవడానికి తొట్టి లేదు, నివసించడానికి ఇల్లు లేదు.",
        "మరియ, యోసేపులు అత్యంత వినయపూర్వకమైన పరిస్థితుల్లో [[ఆయనను]] ఆహ్వానించారు. అప్పుడే జరిగిన ఆ మహా సంఘటన యొక్క గొప్పతనాన్ని వారు ఇంకా గ్రహించలేకపోయి ఉండవచ్చు.",
        "కానీ ఆ సూచనలు కనిపించడం మొదలయ్యాయి.",
        "జ్ఞానులు దూరదేశాల నుండి వచ్చి, కానుకలు తెచ్చి [[ఆయన]] ముందు సాగిలపడ్డారు. [[ఆయనను]] [[మెస్సీయా]] అని పిలిచిన ప్రజలు ఒక నిజమైన [[రాజును]], నిజమైన [[రక్షకుడిని]], నిజమైన [[విమోచకుడిని]] కిరీటాభిషేకం చేశారు. తనకు సన్నిహితుని మరణాన్ని తట్టుకోలేక కన్నీరు కార్చి, లాజరును మృతులలో నుండి లేపమని పరలోకపు తండ్రిని ప్రార్థించినవాడు [[ఆయనే]]. అయినప్పటికీ, [[బేత్లెహేములోని ఈ శిశువుకు]] తన ముందు ఏమి వేచి ఉందో తెలుసు.",
        "ఒకరోజు [[తనను]] ఆహ్వానించిన చాలామంది [[తనను]] విడిచి వెళ్తారని [[ఆయనకు]] తెలుసు. తాను తిరస్కరించబడతానని, ద్రోహానికి గురవుతానని, ఒంటరిగా బాధపడాల్సి వస్తుందని [[ఆయనకు]] తెలుసు. మరణంపై, సమాధిపై విజయం సాధించడానికి మానవాళి యొక్క ప్రతి పాపాన్ని, ప్రతి దుఃఖాన్ని, ప్రతి బాధను, ప్రతి శ్రమను తనపై వేసుకుని, ప్రతి రంధ్రం నుండి రక్తం కారుస్తూ భరించాల్సిన ఊహించలేని మూల్యం చెల్లించాలని, [[ఆయన]] సృష్టించిన ప్రతి ఆనందాన్ని సైతం తనపై మోసుకోవాల్సి ఉంటుందని [[ఆయనకు]] తెలుసు. ఓహో! మనల్ని సంపూర్ణంగా ఆదరించడం ఎలాగో తెలుసుకోవడానికి ఆ చేదు గిన్నెను త్రాగడానికి [[ఆయన]] ఎంత దయామయుడు!",
        "పాపం మరియు మరణపు వెలను చెల్లించి, [[ఆయన]] మనల్ని తన సొంతం చేసుకున్నాడు; మన పాపాలను విడిచిపెట్టడం ద్వారా, మనము [[ఆయనకు]] రుణపడి ఉండగలము.",
        "[[క్రీస్తు]] జన్మ నిశ్శబ్దమైనది, వెచ్చనైనది, ఖచ్చితమైనది — అది మీ కోసం, మీ ప్రేమగల పరలోకపు తండ్రి నుండి.",
        "ఈ విషయాలను [[యేసు క్రీస్తు]] యొక్క మహిమగల నామంలో పంచుకుంటున్నాను. ఆమేన్.",
        "మీరు ఈ లేఖను చదువుతున్నారంటే, [[క్రీస్తు]] ద్వారా నేను శ్రద్ధ వహించి, ప్రేమించి, సహవాసం చేయడానికి ఆశీర్వదించబడిన వ్యక్తి మీరని మీకు తెలియాలని కోరుకుంటున్నాను. మీకు ఎంతో, ఎంతో ఆనందకరమైన క్రిస్మస్ శుభాకాంక్షలు."
      ]
    }
  };

  // Parse [[...]] into rich segments so highlighted Christ words type live in bold crimson
  function parseSegments(raw) {
    const out = [];
    const re = /\[\[([^\]]+)\]\]/g;
    let last = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out.push({ text: raw.slice(last, m.index), hl: false });
      out.push({ text: m[1], hl: true });
      last = re.lastIndex;
    }
    if (last < raw.length) out.push({ text: raw.slice(last), hl: false });
    return out;
  }

  function renderRichFull(container, raw) {
    container.textContent = "";
    const segs = parseSegments(raw);
    for (const seg of segs) {
      if (seg.hl) {
        const s = document.createElement("strong");
        s.className = "christ-hl";
        s.textContent = seg.text;
        container.appendChild(s);
      } else {
        container.appendChild(document.createTextNode(seg.text));
      }
    }
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const params = new URLSearchParams(window.location.search);

  let currentLang = params.get("lang") === "te" ? "te" : "en";

  // DOM references
  const cardStage = document.getElementById("cardStage");
  const scene = document.querySelector(".scene");
  const letterCard = document.getElementById("letterCard");
  const titleLine1 = document.getElementById("titleLine1");
  const titleLine2 = document.getElementById("titleLine2");
  const ornament = document.getElementById("ornament");
  const letterBody = document.getElementById("letterBody");
  const toastEl = document.getElementById("toast");

  const signatureWrap = document.getElementById("signatureWrap");
  const sigSvg = signatureWrap.querySelector(".signature-svg");
  const sigImg = document.getElementById("sigImg");
  const sigPathEls = Array.from(document.querySelectorAll("#sigMaskPaths path"));
  const sigNib = document.getElementById("sigNib");
  const sigTe = document.getElementById("signatureTe");

  const btnLangEn = document.getElementById("btnLangEn");
  const btnLangTe = document.getElementById("btnLangTe");
  const btnPlayPause = document.getElementById("btnPlayPause");
  const playPauseLabel = document.getElementById("playPauseLabel");
  const iconPause = btnPlayPause.querySelector(".icon-pause");
  const iconPlay = btnPlayPause.querySelector(".icon-play");
  const btnReplay = document.getElementById("btnReplay");
  const replayLabel = document.getElementById("replayLabel");
  const btnFull = document.getElementById("btnFull");
  const fullLabel = document.getElementById("fullLabel");
  const btnSpeed = document.getElementById("btnSpeed");
  const speedLabel = document.getElementById("speedLabel");
  const speedTextLabel = document.getElementById("speedTextLabel");
  const btnFontSize = document.getElementById("btnFontSize");
  const fontSizeBadge = document.getElementById("fontSizeBadge");
  const fontSizeLabel = document.getElementById("fontSizeLabel");
  const btnSnow = document.getElementById("btnSnow");
  const snowLabel = document.getElementById("snowLabel");
  const iconSnow = btnSnow.querySelector(".icon-snow");
  const iconFlurry = btnSnow.querySelector(".icon-flurry");
  const iconSnowOff = btnSnow.querySelector(".icon-snow-off");

  const bgMusic = document.getElementById("bgMusic");
  bgMusic.volume = 0.7;
  const btnMusic = document.getElementById("btnMusic");
  const musicLabel = document.getElementById("musicLabel");
  const btnShare = document.getElementById("btnShare");
  const shareLabel = document.getElementById("shareLabel");
  const btnPhoto = document.getElementById("btnPhoto");
  const photoLabel = document.getElementById("photoLabel");
  const iconMusicOn = btnMusic.querySelector(".icon-music-on");
  const iconMusicOff = btnMusic.querySelector(".icon-music-off");

  const controlsBar = document.getElementById("controlsBar");
  const btnControlsToggle = document.getElementById("btnControlsToggle");
  const iconExpand = btnControlsToggle.querySelector(".icon-expand");
  const iconCollapse = btnControlsToggle.querySelector(".icon-collapse");

  const setupOverlay = document.getElementById("setupOverlay");
  const popLangEn = document.getElementById("popLangEn");
  const popLangTe = document.getElementById("popLangTe");
  const popSize1x = document.getElementById("popSize1x");
  const popSize2x = document.getElementById("popSize2x");
  const popSpeed1x = document.getElementById("popSpeed1x");
  const popSpeed2x = document.getElementById("popSpeed2x");
  const popMusicOn = document.getElementById("popMusicOn");
  const popMusicOff = document.getElementById("popMusicOff");
  const btnSetupContinue = document.getElementById("btnSetupContinue");
  const setupCountdown = document.getElementById("setupCountdown");
  let setupCountdownTimer = null;
  let setupSecondsLeft = 10;
  let setupDone = false;

  function stopSetupCountdown() {
    if (setupCountdownTimer !== null) {
      clearInterval(setupCountdownTimer);
      setupCountdownTimer = null;
    }
  }

  function completeSetup() {
    if (setupDone) return;
    setupDone = true;
    stopSetupCountdown();
    setupOverlay.setAttribute("hidden", "");
    setControlsCollapsed(true);
    if (!musicUserMuted) {
      bgMusic.volume = 0.7;
      tryPlayMusic(true);
    }
    if (startFull) {
      finishTyping(true);
    } else {
      resetAndStart();
    }
  }

  function resetSetupCountdown() {
    if (setupDone || setupOverlay.hasAttribute("hidden")) return;
    stopSetupCountdown();
    setupSecondsLeft = 10;
    if (setupCountdown) setupCountdown.textContent = String(setupSecondsLeft);
    setupCountdownTimer = setInterval(() => {
      setupSecondsLeft -= 1;
      if (setupSecondsLeft <= 0) {
        completeSetup();
      } else if (setupCountdown) {
        setupCountdown.textContent = String(setupSecondsLeft);
      }
    }, 1000);
  }

  const isMobileViewport = () =>
    window.matchMedia("(max-width: 820px), (orientation: landscape) and (max-height: 540px)").matches;

  function setControlsCollapsed(collapsed) {
    controlsBar.classList.toggle("collapsed", collapsed);
    btnControlsToggle.setAttribute("aria-expanded", String(!collapsed));
    btnControlsToggle.setAttribute("aria-label", collapsed ? "Expand controls" : "Minimize controls");
    iconExpand.toggleAttribute("hidden", !collapsed);
    iconCollapse.toggleAttribute("hidden", collapsed);
  }

  function syncPopupPills() {
    popLangEn.classList.toggle("active", currentLang === "en");
    popLangTe.classList.toggle("active", currentLang === "te");
    popSize1x.classList.toggle("active", !isFont2x);
    popSize2x.classList.toggle("active", isFont2x);
    popSpeed1x.classList.toggle("active", speedIdx === 0);
    popSpeed2x.classList.toggle("active", speedIdx === 1);
    popMusicOn.classList.toggle("active", !musicUserMuted);
    popMusicOff.classList.toggle("active", musicUserMuted);
  }

  // Create 10 reusable paragraph elements up front
  const pNodes = CONTENT.en.paragraphs.map(() => {
    const p = document.createElement("p");
    p.className = "letter-p";
    const span = document.createElement("span");
    p.appendChild(span);
    letterBody.appendChild(p);
    return { p, span };
  });

  // Single gliding fountain-pen caret reused throughout the typing sequence
  const caret = document.createElement("span");
  caret.className = "caret";
  caret.setAttribute("aria-hidden", "true");

  // ========================================================================
  // 1. Stroke-by-Stroke Handwritten Signature Animation Engine
  // ========================================================================
  const sigLengths = sigPathEls.map((el) => {
    const len = Math.max(1, el.getTotalLength());
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    return len;
  });
  const sigTotalLen = sigLengths.reduce((a, b) => a + b, 0);
  // Subtle pen-lift pause (ms equivalent) between disconnected strokes
  const SIG_DRAW_MS = 2850;
  let sigRafId = null;
  let sigStartTime = 0;

  function stopSigAnim() {
    if (sigRafId !== null) {
      cancelAnimationFrame(sigRafId);
      sigRafId = null;
    }
    sigNib.setAttribute("opacity", "0");
  }

  function syncSignatureLanguage() {
    const isTe = currentLang === "te";
    sigSvg.toggleAttribute("hidden", isTe);
    sigTe.toggleAttribute("hidden", !isTe);
    signatureWrap.setAttribute("aria-label", CONTENT[currentLang].sigAria);
  }

  function resetSignature() {
    stopSigAnim();
    syncSignatureLanguage();
    // Hide the signature image & every stroke path so zero round-cap dots appear early!
    sigImg.style.opacity = "0";
    sigImg.style.visibility = "hidden";
    sigPathEls.forEach((el, i) => {
      el.style.visibility = "hidden";
      el.style.strokeDashoffset = `${sigLengths[i]}`;
    });
    sigTe.classList.remove("writing", "revealed");
  }

  function revealSignatureInstant() {
    stopSigAnim();
    syncSignatureLanguage();
    if (currentLang === "te") {
      sigTe.classList.remove("writing");
      sigTe.classList.add("revealed");
      return;
    }
    sigImg.style.opacity = "1";
    sigImg.style.visibility = "visible";
    sigPathEls.forEach((el) => {
      el.style.visibility = "visible";
      el.style.strokeDashoffset = "0";
    });
  }

  function animateSignatureWrite() {
    resetSignature();
    if (currentLang === "te") {
      void sigTe.offsetWidth;
      sigTe.classList.add("writing");
      return;
    }
    sigImg.style.opacity = "1";
    sigImg.style.visibility = "visible";
    sigStartTime = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - sigStartTime) / SIG_DRAW_MS);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      let targetDist = eased * sigTotalLen;

      let activeEl = null;
      let activeLocal = 0;
      for (let i = 0; i < sigPathEls.length; i++) {
        const len = sigLengths[i];
        if (targetDist >= len) {
          sigPathEls[i].style.visibility = "visible";
          sigPathEls[i].style.strokeDashoffset = "0";
          targetDist -= len;
        } else if (targetDist > 0) {
          sigPathEls[i].style.visibility = "visible";
          sigPathEls[i].style.strokeDashoffset = `${len - targetDist}`;
          activeEl = sigPathEls[i];
          activeLocal = targetDist;
          targetDist = 0;
        } else {
          // Keep unstarted strokes hidden so stroke-linecap="round" never paints a stray dot
          sigPathEls[i].style.visibility = "hidden";
          sigPathEls[i].style.strokeDashoffset = `${len}`;
        }
      }

      if (activeEl && t < 0.995) {
        const pt = activeEl.getPointAtLength(activeLocal);
        sigNib.setAttribute("cx", pt.x.toFixed(1));
        sigNib.setAttribute("cy", pt.y.toFixed(1));
        sigNib.setAttribute("opacity", "0.96");
      } else {
        sigNib.setAttribute("opacity", "0");
      }

      if (t < 1) {
        sigRafId = requestAnimationFrame(frame);
      } else {
        sigRafId = null;
        revealSignatureInstant();
      }
    }

    sigRafId = requestAnimationFrame(frame);
  }

  // ========================================================================
  // 2. Typing State Machine (with live bold crimson Christ segments)
  // ========================================================================
  // 1x runs at the previous 1.5x pace; 2x runs at double that (previous 3x pace)
  const SPEEDS = [
    { label: "1\u00d7", mult: 1 / 1.5 },
    { label: "2\u00d7", mult: 1 / 3 }
  ];
  let speedIdx = 0;
  let steps = [];
  let stepIndex = 0;
  let segIndex = 0;
  let charIndex = 0;
  let activeSegNode = null;
  let isPaused = false;
  let isFinished = false;
  let timerId = null;

  function buildSteps(lang) {
    const c = CONTENT[lang];
    return [
      { kind: "text", el: titleLine1, segs: [{ text: c.title[0], hl: false }], baseMs: lang === "te" ? 36 : 42, isTitle: true, pauseAfter: 160 },
      { kind: "text", el: titleLine2, segs: [{ text: c.title[1], hl: false }], baseMs: lang === "te" ? 36 : 42, isTitle: true, pauseAfter: 300 },
      { kind: "ornament", pauseAfter: 580 },
      ...c.paragraphs.map((raw, i) => ({
        kind: "text",
        el: pNodes[i].span,
        segs: parseSegments(raw),
        baseMs: lang === "te" ? 20 : 22,
        isTitle: false,
        pauseAfter: i === c.paragraphs.length - 1 ? 460 : 310
      })),
      { kind: "signature" }
    ];
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function applyLangChrome() {
    const c = CONTENT[currentLang];
    document.documentElement.lang = c.htmlLang;
    document.title = c.pageTitle;
    const isEn = currentLang === "en";
    btnLangEn.classList.toggle("active", isEn);
    btnLangEn.setAttribute("aria-pressed", String(isEn));
    btnLangTe.classList.toggle("active", !isEn);
    btnLangTe.setAttribute("aria-pressed", String(!isEn));
    replayLabel.textContent = c.replayLabel;
    fullLabel.textContent = c.fullLabel;
    speedTextLabel.textContent = c.speedTextLabel;
    fontSizeLabel.textContent = c.fontSizeLabel;
    musicLabel.textContent = !bgMusic.paused ? c.musicOnLabel : c.musicOffLabel;
    shareLabel.textContent = c.shareLabel;
    photoLabel.textContent = c.photoLabel;
    snowLabel.textContent = c.snowLabels[SNOW_MODES[snowModeIdx].key];
    syncSignatureLanguage();
    updatePlayPauseUI();
  }

  function updatePlayPauseUI() {
    const c = CONTENT[currentLang];
    if (isFinished) {
      playPauseLabel.textContent = c.playLabel;
      iconPause.setAttribute("hidden", "");
      iconPlay.removeAttribute("hidden");
      btnPlayPause.setAttribute("aria-label", "Play letter again");
      return;
    }
    if (isPaused) {
      playPauseLabel.textContent = c.resumeLabel;
      iconPause.setAttribute("hidden", "");
      iconPlay.removeAttribute("hidden");
      btnPlayPause.setAttribute("aria-label", "Resume typing");
      caret.classList.add("paused");
    } else {
      playPauseLabel.textContent = c.pauseLabel;
      iconPause.removeAttribute("hidden");
      iconPlay.setAttribute("hidden", "");
      btnPlayPause.setAttribute("aria-label", "Pause typing");
      caret.classList.remove("paused");
    }
  }

  function clearTimer() {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function delayForChar(ch, baseMs) {
    const jitter = (Math.random() - 0.5) * 12;
    let ms = baseMs + jitter;
    if (ch === "." || ch === "!" || ch === "?") ms += 220;
    else if (ch === ";" || ch === ":" || ch === "\u2014") ms += 160;
    else if (ch === ",") ms += 105;
    else if (ch === " ") ms *= 0.7;
    return Math.max(8, Math.round(ms * SPEEDS[speedIdx].mult));
  }

  function scheduleNext(ms) {
    clearTimer();
    if (isPaused || isFinished) return;
    timerId = setTimeout(tick, ms);
  }

  function attachCaret(step) {
    caret.className = step.isTitle ? "caret" : "caret ink-body";
    if (isPaused) caret.classList.add("paused");
    if (step.el.nextSibling !== caret) step.el.after(caret);
  }

  function tick() {
    if (isPaused || isFinished) return;
    if (stepIndex >= steps.length) {
      finishTyping(false);
      return;
    }

    const step = steps[stepIndex];

    if (step.kind === "ornament") {
      caret.remove();
      ornament.classList.add("drawn");
      stepIndex++;
      segIndex = 0;
      charIndex = 0;
      activeSegNode = null;
      scheduleNext(Math.round(step.pauseAfter * SPEEDS[speedIdx].mult));
      return;
    }

    if (step.kind === "signature") {
      caret.remove();
      animateSignatureWrite();
      finishTyping(false);
      return;
    }

    attachCaret(step);
    const seg = step.segs[segIndex];
    if (!activeSegNode) {
      if (seg.hl) {
        const strong = document.createElement("strong");
        strong.className = "christ-hl";
        step.el.appendChild(strong);
        activeSegNode = strong;
      } else {
        const tn = document.createTextNode("");
        step.el.appendChild(tn);
        activeSegNode = tn;
      }
    }

    // Advance by one Unicode code point (prevents splitting surrogate pairs)
    const ch = Array.from(seg.text)[charIndex];
    if (activeSegNode.nodeType === Node.TEXT_NODE) {
      activeSegNode.nodeValue += ch;
    } else {
      activeSegNode.textContent += ch;
    }
    charIndex++;

    const segLen = Array.from(seg.text).length;
    if (charIndex >= segLen) {
      segIndex++;
      charIndex = 0;
      activeSegNode = null;
      if (segIndex >= step.segs.length) {
        stepIndex++;
        segIndex = 0;
        scheduleNext(Math.round(step.pauseAfter * SPEEDS[speedIdx].mult));
        return;
      }
    }
    scheduleNext(delayForChar(ch, step.baseMs));
  }

  function finishTyping(instant) {
    clearTimer();
    isFinished = true;
    isPaused = false;
    activeSegNode = null;
    caret.remove();
    if (instant) {
      const c = CONTENT[currentLang];
      titleLine1.textContent = c.title[0];
      titleLine2.textContent = c.title[1];
      ornament.classList.add("drawn", "instant");
      c.paragraphs.forEach((raw, i) => renderRichFull(pNodes[i].span, raw));
      revealSignatureInstant();
    }
    updatePlayPauseUI();
  }

  function resetAndStart() {
    clearTimer();
    steps = buildSteps(currentLang);
    stepIndex = 0;
    segIndex = 0;
    charIndex = 0;
    activeSegNode = null;
    isPaused = false;
    isFinished = false;
    titleLine1.textContent = "";
    titleLine2.textContent = "";
    ornament.classList.remove("drawn", "instant");
    pNodes.forEach(({ span }) => { span.textContent = ""; });
    resetSignature();
    caret.remove();
    fitCard();
    updatePlayPauseUI();
    scheduleNext(300);
  }

  function togglePause() {
    if (isFinished) {
      resetAndStart();
      return;
    }
    isPaused = !isPaused;
    updatePlayPauseUI();
    if (!isPaused) scheduleNext(60);
    else clearTimer();
  }

  // ========================================================================
  // 3. Dynamic Zero-Scroll Auto-Fit (works seamlessly for English & Telugu)
  // ========================================================================
  function fitCard() {
    const prevFont2x = letterCard.classList.contains("font-2x");
    if (prevFont2x) letterCard.classList.remove("font-2x");

    const prevT1 = titleLine1.textContent;
    const prevT2 = titleLine2.textContent;
    const prevOrnClass = ornament.className;
    const prevPHtml = pNodes.map(({ span }) => span.innerHTML);
    const prevSigOffsets = sigPathEls.map((el) => el.style.strokeDashoffset);
    const caretParent = caret.parentNode;
    const caretNext = caret.nextSibling;
    if (caretParent) caret.remove();

    const c = CONTENT[currentLang];
    titleLine1.textContent = c.title[0];
    titleLine2.textContent = c.title[1];
    ornament.className = "ornament drawn instant";
    c.paragraphs.forEach((raw, i) => renderRichFull(pNodes[i].span, raw));
    letterCard.style.height = "";
    letterCard.style.minHeight = "";

    const cs = getComputedStyle(scene);
    const availH = Math.max(
      240,
      scene.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
    );

    const rootStyle = document.documentElement.style;
    const fitsAt = (s) => {
      rootStyle.setProperty("--fit", s.toFixed(4));
      const h = letterCard.getBoundingClientRect().height;
      const l1 = titleLine1.getClientRects().length;
      const l2 = titleLine2.getClientRects().length;
      return h <= availH && l1 <= 1 && l2 <= 1;
    };

    let lo = 0.36;
    let hi = 1.16;
    if (!fitsAt(lo)) {
      rootStyle.setProperty("--fit", "0.35");
    } else {
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) * 0.5;
        if (fitsAt(mid)) lo = mid;
        else hi = mid;
      }
      rootStyle.setProperty("--fit", (lo * 0.985).toFixed(4));
    }

    const finalH = Math.min(availH, Math.ceil(letterCard.getBoundingClientRect().height));
    // Lock exact height so nothing shifts upward when typing ends or Full is clicked
    letterCard.style.height = `${finalH}px`;
    letterCard.style.minHeight = `${finalH}px`;

    // Re-apply 2× font mode after computing the crisp 1× base scale so text genuinely doubles
    if (prevFont2x) {
      letterCard.classList.add("font-2x");
      letterCard.style.height = `${availH}px`;
      letterCard.style.minHeight = `${availH}px`;
    }

    // Restore live typing state cleanly
    titleLine1.textContent = prevT1;
    titleLine2.textContent = prevT2;
    ornament.className = prevOrnClass;
    pNodes.forEach(({ span }, i) => { span.innerHTML = prevPHtml[i]; });
    sigPathEls.forEach((el, i) => { el.style.strokeDashoffset = prevSigOffsets[i]; });
    if (caretParent) caretParent.insertBefore(caret, caretNext);
  }

  let fitTimer = null;
  function scheduleFit() {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitCard, 90);
  }

  // ========================================================================
  // 4. Interactive 60fps Snowfall Canvas (STRICTLY BEHIND the letter note)
  // ========================================================================
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });

  const SNOW_MODES = [
    { key: "gentle", count: 86, speed: 1.0, active: true },
    { key: "flurry", count: 168, speed: 1.48, active: true },
    { key: "off", count: 0, speed: 0, active: false }
  ];
  let snowModeIdx = prefersReducedMotion ? 2 : 0;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let flakes = [];
  let bursts = [];
  let pointerX = -9999;
  let pointerY = -9999;
  let windTarget = 0;
  let windCurrent = 0;
  let rafSnowId = null;
  let rafParId = null;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlake(randomY) {
    const layer = Math.random();
    const isCrystal = layer > 0.84;
    const isBokeh = layer < 0.28;
    const radius = isCrystal
      ? 4.0 + Math.random() * 3.6
      : isBokeh
        ? 1.5 + Math.random() * 2.2
        : 1.9 + Math.random() * 2.4;

    return {
      x: Math.random() * (width + 80) - 40,
      y: randomY ? Math.random() * height : -18 - Math.random() * 40,
      r: radius,
      vy: 0.34 + layer * 0.95 + Math.random() * 0.3,
      vx: (Math.random() - 0.5) * 0.35,
      swayAmp: 0.25 + Math.random() * 0.65,
      swayFreq: 0.008 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.018,
      alpha: isBokeh ? 0.26 + Math.random() * 0.24 : isCrystal ? 0.72 + Math.random() * 0.25 : 0.48 + Math.random() * 0.34,
      isCrystal,
      warm: Math.random() < 0.24
    };
  }

  function syncFlakeCount() {
    const target = SNOW_MODES[snowModeIdx].count;
    const scaled = Math.round(target * Math.max(0.65, Math.min(1.25, width / 1280)));
    while (flakes.length < scaled) flakes.push(createFlake(true));
    if (flakes.length > scaled) flakes.length = scaled;
  }

  function drawCrystal(x, y, r, rot, alpha, warm) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = warm
      ? `rgba(255, 244, 214, ${alpha})`
      : `rgba(255, 253, 250, ${alpha})`;
    ctx.lineWidth = Math.max(0.9, r * 0.16);
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      const b = r * 0.54;
      ctx.moveTo(0, -b);
      ctx.lineTo(-r * 0.24, -b - r * 0.22);
      ctx.moveTo(0, -b);
      ctx.lineTo(r * 0.24, -b - r * 0.22);
      ctx.stroke();
    }
    ctx.restore();
  }

  function spawnBurst(cx, cy, count) {
    if (SNOW_MODES[snowModeIdx].key === "off") return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 3.1;
      const isStar = Math.random() < 0.36;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 0.85,
        r: isStar ? 3.6 + Math.random() * 3.2 : 1.6 + Math.random() * 2.5,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.06,
        isCrystal: isStar,
        warm: Math.random() < 0.35
      });
    }
  }

  // Add delicate golden candlelight stardust motes floating behind the note
  const motes = [];
  function syncMoteCount() {
    const target = SNOW_MODES[snowModeIdx].key === "off" ? 0 : Math.round(22 * Math.max(0.6, Math.min(1.25, width / 1280)));
    while (motes.length < target) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.1,
        vy: -(0.08 + Math.random() * 0.16),
        vx: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * Math.PI * 2,
        freq: 0.015 + Math.random() * 0.02
      });
    }
    if (motes.length > target) motes.length = target;
  }

  function animateSnow() {
    if (document.hidden) {
      rafSnowId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    const mode = SNOW_MODES[snowModeIdx];

    windCurrent += (windTarget - windCurrent) * 0.04;
    windTarget *= 0.96;

    if (mode.count > 0) {
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq;
        f.rot += f.rotSpeed;

        const dx = f.x - pointerX;
        const dy = f.y - pointerY;
        const distSq = dx * dx + dy * dy;
        let pushX = 0;
        let pushY = 0;
        if (distSq < 14000 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 118) * 1.45;
          pushX = (dx / dist) * force;
          pushY = (dy / dist) * force * 0.55;
        }

        f.x += f.vx + Math.sin(f.phase) * f.swayAmp + windCurrent + pushX;
        f.y += f.vy * mode.speed + pushY;

        if (f.y > height + 18) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -30) f.x = width + 24;
        else if (f.x > width + 30) f.x = -24;

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.rot, f.alpha, f.warm);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.warm
            ? `rgba(255, 240, 206, ${f.alpha})`
            : `rgba(255, 253, 250, ${f.alpha})`;
          ctx.fill();
        }
      }
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.045;
      b.vx *= 0.985;
      b.rot += b.rotSpeed;
      b.life -= b.decay;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      if (b.isCrystal) {
        drawCrystal(b.x, b.y, b.r, b.rot, b.life * 0.92, b.warm);
      } else {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.warm
          ? `rgba(255, 234, 178, ${b.life * 0.9})`
          : `rgba(255, 253, 250, ${b.life * 0.9})`;
        ctx.fill();
      }
    }

    // Draw soft rising golden candlelight stardust motes behind the note
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.phase += m.freq;
      m.x += m.vx + Math.sin(m.phase) * 0.18;
      m.y += m.vy;
      if (m.y < -12) { m.y = height + 10; m.x = Math.random() * width; }
      const glow = 0.18 + 0.34 * (0.5 + 0.5 * Math.sin(m.phase * 1.4));
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 224, 152, ${glow.toFixed(3)})`;
      ctx.fill();
    }

    rafSnowId = requestAnimationFrame(animateSnow);
  }

  // ========================================================================
  // 5. Gentle Desktop 3D Parallax & Pointer Wind
  // ========================================================================
  let lastPointerX = null;
  let tiltTargetX = 0, tiltTargetY = 0, tiltCurX = 0, tiltCurY = 0;
  let parTargetX = 0, parTargetY = 0, parCurX = 0, parCurY = 0;
  let bgParTargetX = 0, bgParTargetY = 0, bgParCurX = 0, bgParCurY = 0;
  let sheenTargetX = 28, sheenTargetY = 22, sheenCurX = 28, sheenCurY = 22;

  let isCapturingPhoto = false;
  function updateParallax() {
    if (document.hidden) {
      rafParId = null;
      return;
    }
    if (!prefersReducedMotion && !isCapturingPhoto) {
      tiltCurX += (tiltTargetX - tiltCurX) * 0.08;
      tiltCurY += (tiltTargetY - tiltCurY) * 0.08;
      parCurX += (parTargetX - parCurX) * 0.08;
      parCurY += (parTargetY - parCurY) * 0.08;
      bgParCurX += (bgParTargetX - bgParCurX) * 0.06;
      bgParCurY += (bgParTargetY - bgParCurY) * 0.06;
      sheenCurX += (sheenTargetX - sheenCurX) * 0.08;
      sheenCurY += (sheenTargetY - sheenCurY) * 0.08;

      const rootStyle = document.documentElement.style;
      rootStyle.setProperty("--par-x", `${Math.round(parCurX)}px`);
      rootStyle.setProperty("--par-y", `${Math.round(parCurY)}px`);
      rootStyle.setProperty("--bg-par-x", `${bgParCurX.toFixed(2)}px`);
      rootStyle.setProperty("--bg-par-y", `${bgParCurY.toFixed(2)}px`);
      cardStage.style.setProperty("--sheen-x", `${sheenCurX.toFixed(1)}%`);
      cardStage.style.setProperty("--sheen-y", `${sheenCurY.toFixed(1)}%`);
    }
    rafParId = requestAnimationFrame(updateParallax);
  }

  function applyParallaxNormalized(nx, ny) {
    const cx = Math.max(-1, Math.min(1, nx));
    const cy = Math.max(-1, Math.min(1, ny));
    tiltTargetY = cx * 3.0;
    tiltTargetX = -cy * 2.5;
    parTargetX = cx * 10.5;
    parTargetY = cy * 8.0;
    bgParTargetX = -cx * 18.0;
    bgParTargetY = -cy * 14.0;
    sheenTargetX = Math.max(0, Math.min(100, (cx * 0.5 + 0.5) * 100));
    sheenTargetY = Math.max(0, Math.min(100, (cy * 0.5 + 0.5) * 100));
  }

  window.addEventListener("pointermove", (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (lastPointerX !== null) {
      const dv = (e.clientX - lastPointerX) * 0.06;
      windTarget = Math.max(-2.6, Math.min(2.6, windTarget + dv));
    }
    lastPointerX = e.clientX;

    if (!prefersReducedMotion && width > 0 && height > 0) {
      const nx = (e.clientX / width - 0.5) * 2;
      const ny = (e.clientY / height - 0.5) * 2;
      applyParallaxNormalized(nx, ny);
    }
  }, { passive: true });

  // Gentle gyroscope parallax on mobile devices that fire deviceorientation
  if (window.DeviceOrientationEvent && !prefersReducedMotion) {
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 25));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 25));
      applyParallaxNormalized(nx, ny);
    }, { passive: true });
  }

  window.addEventListener("pointerleave", () => {
    pointerX = -9999;
    pointerY = -9999;
    lastPointerX = null;
    tiltTargetX = 0; tiltTargetY = 0;
    parTargetX = 0; parTargetY = 0;
    bgParTargetX = 0; bgParTargetY = 0;
    sheenTargetX = 28; sheenTargetY = 22;
  });

  // Tap/click on the burgundy backdrop (outside the note & controls) bursts snow
  document.addEventListener("click", (e) => {
    if (e.target.closest(".controls") || e.target.closest(".letter-card")) return;
    spawnBurst(e.clientX, e.clientY, 20);
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      if (rafSnowId === null) rafSnowId = requestAnimationFrame(animateSnow);
      if (rafParId === null && finePointer) rafParId = requestAnimationFrame(updateParallax);
    }
  });

  // ========================================================================
  // 6. Controls (no keyboard shortcuts bound)
  // ========================================================================
  function setLanguage(lang) {
    if (currentLang === lang) return;
    currentLang = lang;
    applyLangChrome();
    if (isFinished) {
      fitCard();
      finishTyping(true);
    } else {
      resetAndStart();
    }
    showToast(CONTENT[currentLang].toastSwitched);
  }

  btnLangEn.addEventListener("click", () => setLanguage("en"));
  btnLangTe.addEventListener("click", () => setLanguage("te"));

  btnPlayPause.addEventListener("click", togglePause);

  btnReplay.addEventListener("click", () => {
    resetAndStart();
    showToast(CONTENT[currentLang].toastReplay);
  });

  btnFull.addEventListener("click", () => {
    finishTyping(true);
    showToast(CONTENT[currentLang].toastFull);
  });

  btnSpeed.addEventListener("click", () => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    speedLabel.textContent = SPEEDS[speedIdx].label;
    syncPopupPills();
    showToast(CONTENT[currentLang].toastSpeed(SPEEDS[speedIdx].label));
  });

  function updateSnowIcon() {
    const key = SNOW_MODES[snowModeIdx].key;
    iconSnow.toggleAttribute("hidden", key !== "gentle");
    iconFlurry.toggleAttribute("hidden", key !== "flurry");
    iconSnowOff.toggleAttribute("hidden", key !== "off");
  }

  let isFont2x = false;
  function applyFontSize(use2x, showMsg) {
    isFont2x = use2x;
    letterCard.classList.toggle("font-2x", isFont2x);
    fontSizeBadge.textContent = isFont2x ? "2\u00d7" : "1\u00d7";
    btnFontSize.classList.toggle("active", isFont2x);
    btnFontSize.setAttribute("aria-pressed", String(isFont2x));
    btnFontSize.setAttribute("aria-label", isFont2x ? "Text size 2\u00d7" : "Text size 1\u00d7");
    if (isFont2x) {
      const cs = getComputedStyle(scene);
      const availH = Math.max(
        240,
        scene.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      );
      letterCard.style.height = `${availH}px`;
      letterCard.style.minHeight = `${availH}px`;
    } else {
      letterCard.scrollTop = 0;
      fitCard();
    }
    syncPopupPills();
    if (showMsg) showToast(CONTENT[currentLang].toastFontSize(isFont2x ? "2\u00d7" : "1\u00d7"));
  }

  btnFontSize.addEventListener("click", () => applyFontSize(!isFont2x, true));

  btnControlsToggle.addEventListener("click", () => {
    setControlsCollapsed(!controlsBar.classList.contains("collapsed"));
  });

  document.addEventListener("click", (e) => {
    if (isMobileViewport() && !controlsBar.classList.contains("collapsed") && !e.target.closest("#controlsBar") && !e.target.closest("#setupOverlay")) {
      setControlsCollapsed(true);
    }
  });

  popLangEn.addEventListener("click", () => { setLanguage("en"); syncPopupPills(); resetSetupCountdown(); });
  popLangTe.addEventListener("click", () => { setLanguage("te"); syncPopupPills(); resetSetupCountdown(); });
  popSize1x.addEventListener("click", () => { applyFontSize(false, false); resetSetupCountdown(); });
  popSize2x.addEventListener("click", () => { applyFontSize(true, false); resetSetupCountdown(); });
  popSpeed1x.addEventListener("click", () => {
    speedIdx = 0;
    speedLabel.textContent = SPEEDS[speedIdx].label;
    syncPopupPills();
    resetSetupCountdown();
  });
  popSpeed2x.addEventListener("click", () => {
    speedIdx = 1;
    speedLabel.textContent = SPEEDS[speedIdx].label;
    syncPopupPills();
    resetSetupCountdown();
  });
  popMusicOn.addEventListener("click", () => {
    musicUserMuted = false;
    syncPopupPills();
    resetSetupCountdown();
  });
  popMusicOff.addEventListener("click", () => {
    musicUserMuted = true;
    bgMusic.pause();
    updateMusicUI(false);
    syncPopupPills();
    resetSetupCountdown();
  });

  btnSetupContinue.addEventListener("click", completeSetup);

  btnSnow.addEventListener("click", () => {
    snowModeIdx = (snowModeIdx + 1) % SNOW_MODES.length;
    const mode = SNOW_MODES[snowModeIdx];
    snowLabel.textContent = CONTENT[currentLang].snowLabels[mode.key];
    btnSnow.classList.toggle("active", mode.active);
    updateSnowIcon();
    syncFlakeCount();
    syncMoteCount();
    showToast(CONTENT[currentLang].toastSnow(mode.active ? snowLabel.textContent : ""));
  });

  // ========================================================================
  // 6b. Background Music (auto-plays 2s after opening; falls back on tap if blocked)
  // ========================================================================
  let musicUserMuted = false;
  let musicHasError = false;
  let musicUnlockArmed = false;

  function updateMusicUI(isPlaying) {
    const c = CONTENT[currentLang];
    btnMusic.classList.toggle("active", isPlaying);
    btnMusic.setAttribute("aria-pressed", String(isPlaying));
    btnMusic.setAttribute("aria-label", isPlaying ? "Turn music off" : "Turn music on");
    musicLabel.textContent = isPlaying ? c.musicOnLabel : c.musicOffLabel;
    iconMusicOn.toggleAttribute("hidden", !isPlaying);
    iconMusicOff.toggleAttribute("hidden", isPlaying);
  }

  function tryPlayMusic(fromUserClick) {
    if (musicUserMuted && !fromUserClick) return;
    if (musicHasError) {
      if (fromUserClick) showToast(CONTENT[currentLang].toastMusicMissing);
      return;
    }
    const p = bgMusic.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        updateMusicUI(true);
      }).catch(() => {
        updateMusicUI(false);
        // Browser blocked unmuted autoplay: gently start on the very first user tap
        if (!musicUnlockArmed && !musicUserMuted) {
          musicUnlockArmed = true;
          const unlock = (ev) => {
            if (ev.target.closest("#btnMusic")) return;
            document.removeEventListener("pointerdown", unlock);
            musicUnlockArmed = false;
            tryPlayMusic(false);
          };
          document.addEventListener("pointerdown", unlock, { passive: true });
        }
      });
    }
  }

  bgMusic.addEventListener("error", () => {
    musicHasError = true;
    updateMusicUI(false);
  });

  btnMusic.addEventListener("click", () => {
    if (musicHasError) {
      showToast(CONTENT[currentLang].toastMusicMissing);
      return;
    }
    if (bgMusic.paused) {
      musicUserMuted = false;
      tryPlayMusic(true);
      showToast(CONTENT[currentLang].toastMusic(true));
    } else {
      musicUserMuted = true;
      bgMusic.pause();
      updateMusicUI(false);
      showToast(CONTENT[currentLang].toastMusic(false));
    }
  });

  // ========================================================================
  // 6c. Share (Copy Site Link) & Photo Mode (Snapshot Without Controls)
  // ========================================================================
  function copyTextFallback(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove();
    return ok;
  }

  btnShare.addEventListener("click", () => {
    const url = new URL(window.location.href);
    url.search = currentLang === "te" ? "?lang=te" : "";
    const shareUrl = url.toString();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl)
        .then(() => showToast(CONTENT[currentLang].toastCopied))
        .catch(() => {
          copyTextFallback(shareUrl);
          showToast(CONTENT[currentLang].toastCopied);
        });
    } else {
      copyTextFallback(shareUrl);
      showToast(CONTENT[currentLang].toastCopied);
    }
  });

  let html2canvasPromise = null;
  function loadHtml2Canvas() {
    if (window.html2canvas) return Promise.resolve(window.html2canvas);
    if (html2canvasPromise) return html2canvasPromise;
    html2canvasPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
      s.crossOrigin = "anonymous";
      s.onload = () => resolve(window.html2canvas);
      s.onerror = () => { html2canvasPromise = null; reject(new Error("load failed")); };
      document.head.appendChild(s);
    });
    return html2canvasPromise;
  }

  btnPhoto.addEventListener("click", async () => {
    const c = CONTENT[currentLang];
    const prevCtrlVis = controlsBar.style.visibility;
    const prevToastClass = toastEl.className;
    const rootStyle = document.documentElement.style;
    isCapturingPhoto = true;
    document.body.classList.add("capturing-photo");
    rootStyle.setProperty("--par-x", "0px");
    rootStyle.setProperty("--par-y", "0px");
    rootStyle.setProperty("--bg-par-x", "0px");
    rootStyle.setProperty("--bg-par-y", "0px");
    try {
      const h2c = await loadHtml2Canvas();
      controlsBar.style.visibility = "hidden";
      toastEl.classList.remove("show");
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const hiResScale = window.innerWidth <= 820 ? 4 : 3;
      const snap = await h2c(document.body, {
        useCORS: true,
        allowTaint: false,
        scale: hiResScale,
        backgroundColor: "#64252d",
        ignoreElements: (el) => el === controlsBar || el === setupOverlay || el === toastEl
      });
      const a = document.createElement("a");
      a.href = snap.toDataURL("image/jpeg", 0.98);
      a.download = `christmas-letter-${currentLang}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      controlsBar.style.visibility = prevCtrlVis;
      showToast(c.toastPhotoSaved);
    } catch (_) {
      controlsBar.style.visibility = prevCtrlVis;
      toastEl.className = prevToastClass;
      showToast(c.toastPhotoFail);
    } finally {
      document.body.classList.remove("capturing-photo");
      isCapturingPhoto = false;
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    syncFlakeCount();
    scheduleFit();
  });

  window.addEventListener("orientationchange", () => {
    setTimeout(() => {
      resizeCanvas();
      syncFlakeCount();
      fitCard();
    }, 220);
  });

  // ========================================================================
  // 7. Boot
  // ========================================================================
  steps = buildSteps(currentLang);
  applyLangChrome();
  resizeCanvas();
  syncFlakeCount();
  syncMoteCount();
  btnSnow.classList.toggle("active", SNOW_MODES[snowModeIdx].active);
  updateSnowIcon();
  speedLabel.textContent = SPEEDS[speedIdx].label;

  rafSnowId = requestAnimationFrame(animateSnow);
  if (!prefersReducedMotion) rafParId = requestAnimationFrame(updateParallax);

  const startFull = params.has("full") || prefersReducedMotion;
  const openMobilePopup = isMobileViewport() && !startFull;
  setControlsCollapsed(isMobileViewport());
  syncPopupPills();

  fitCard();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fitCard();
      if (isFinished) revealSignatureInstant();
    });
  }

  if (openMobilePopup) {
    setupOverlay.removeAttribute("hidden");
    updatePlayPauseUI();
    resetSetupCountdown();
  } else {
    // Attempt background music auto-play 2 seconds after the site opens (at 70% volume)
    setTimeout(() => tryPlayMusic(false), 2000);
    if (startFull) {
      finishTyping(true);
    } else {
      updatePlayPauseUI();
      scheduleNext(400);
    }
  }
})();
