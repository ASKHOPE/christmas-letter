/* ==========================================================================
   He Had No Crown — Live Interactive Christmas Card
   Zero-dependency vanilla JS:
     1. Exact verbatim letter typing engine with human cadence & nib cursor
     2. Interactive 60fps Canvas snowfall (3 depth planes, wind, tap bursts)
     3. Gentle 3D parallax card tilt & sheen
     4. Twinkling fairy lights, speed/replay/full-text/share controls
   ========================================================================== */

(() => {
  "use strict";

  // Verbatim text transcribed from the uploaded Christmas letter image
  const LETTER_TITLE = [
    "He had no crown, yet He was the",
    "King of Heaven and Earth."
  ];

  const LETTER_PARAGRAPHS = [
    "He was a man who came among us, not to be served, but to serve; not to stand apart from our suffering, but to experience it alongside us, understanding our pains, our sorrows, our weaknesses, and our afflictions. And we should pause for a moment and turn our thoughts to Christ Himself.",
    "A prince\u2019s birth is celebrated with grandeur, but this Babe had no crib to sleep in and no house to dwell in.",
    "Mary and Joseph welcomed Him in the humblest of circumstances. Perhaps they could not yet comprehend the magnitude of what had just happened.",
    "But the signs began to show.",
    "Wise men travelled from afar, bringing gifts and bowing before Him, and the people who called Him the Messiah marked the crowning of a true King, a true Savior, and a true Redeemer. The One who could not withstand the death of someone close to Him wept and prayed to the Father in Heaven to resurrect Lazarus from the dead. And yet, this same Babe of Bethlehem knew what lay ahead of Him.",
    "He knew that one day, many who welcomed Him would turn away. He knew that He would be rejected, betrayed, and left to suffer alone. He knew that victory over death and the grave would come at an unimaginable cost of Him bleeding from every pore suffering every sin, every sorrow, every pain, and every affliction of humanity and Yet every joy which ever was created by Him now inflicted upon him, And O\u2019 how merciful He was to drink from the bitter cup to know how to succor us fully.",
    "By paying the price of sin and death, He owned us, and by giving up our sins, we can owe Him.",
    "The birth of Christ is silent, warm, and precise, and it is for you, from your loving Heavenly Father.",
    "I share these things in the glorious name of Jesus Christ. Amen.",
    "If you are reading this letter, I just want you to know that you are someone I have cared for, loved, and been blessed to associate with through Christ. I wish you a very, very Merry Christmas."
  ];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // DOM references
  const cardStage = document.getElementById("cardStage");
  const scene = document.querySelector(".scene");
  const letterCard = document.getElementById("letterCard");
  const titleLine1 = document.getElementById("titleLine1");
  const titleLine2 = document.getElementById("titleLine2");
  const ornament = document.getElementById("ornament");
  const letterBody = document.getElementById("letterBody");
  const signatureWrap = document.getElementById("signatureWrap");
  const toastEl = document.getElementById("toast");

  const btnPlayPause = document.getElementById("btnPlayPause");
  const playPauseLabel = document.getElementById("playPauseLabel");
  const iconPause = btnPlayPause.querySelector(".icon-pause");
  const iconPlay = btnPlayPause.querySelector(".icon-play");
  const btnReplay = document.getElementById("btnReplay");
  const btnFull = document.getElementById("btnFull");
  const btnSpeed = document.getElementById("btnSpeed");
  const speedLabel = document.getElementById("speedLabel");
  const btnSnow = document.getElementById("btnSnow");
  const snowLabel = document.getElementById("snowLabel");
  const btnLights = document.getElementById("btnLights");
  const btnShare = document.getElementById("btnShare");

  // ========================================================================
  // 1b. Dynamic Zero-Scroll Auto-Fit (binary search largest crisp scale)
  // ========================================================================
  function fitCard() {
    // Save live typing state so measuring causes zero flicker or reset
    const prevT1 = titleLine1.textContent;
    const prevT2 = titleLine2.textContent;
    const prevOrnClass = ornament.className;
    const prevP = pNodes.map(({ span }) => span.textContent);
    const prevSigClass = signatureWrap.className;
    const caretParent = caret.parentNode;
    const caretNext = caret.nextSibling;
    if (caretParent) caret.remove();

    // Populate complete letter synchronously to measure true final height
    titleLine1.textContent = LETTER_TITLE[0];
    titleLine2.textContent = LETTER_TITLE[1];
    ornament.className = "ornament drawn instant";
    LETTER_PARAGRAPHS.forEach((txt, i) => { pNodes[i].span.textContent = txt; });
    signatureWrap.className = "signature-wrap revealed";
    letterCard.style.minHeight = "";

    const cs = getComputedStyle(scene);
    const availH = Math.max(
      260,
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

    // Binary search largest scale where whole letter fits zero-scroll + 2-line headline
    let lo = 0.42;
    let hi = 1.18;
    if (!fitsAt(lo)) {
      rootStyle.setProperty("--fit", "0.40");
    } else {
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) * 0.5;
        if (fitsAt(mid)) lo = mid;
        else hi = mid;
      }
      rootStyle.setProperty("--fit", (lo * 0.985).toFixed(4));
    }

    // Lock final height so the sheet stays completely still while text types in
    const finalH = Math.min(availH, Math.ceil(letterCard.getBoundingClientRect().height));
    letterCard.style.minHeight = `${finalH}px`;

    // Restore live typing state
    titleLine1.textContent = prevT1;
    titleLine2.textContent = prevT2;
    ornament.className = prevOrnClass;
    pNodes.forEach(({ span }, i) => { span.textContent = prevP[i]; });
    signatureWrap.className = prevSigClass;
    if (caretParent) caretParent.insertBefore(caret, caretNext);
  }

  let fitTimer = null;
  function scheduleFit() {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitCard, 90);
  }

  // Create paragraph DOM elements up front
  const pNodes = LETTER_PARAGRAPHS.map((_, idx) => {
    const p = document.createElement("p");
    p.className = idx === LETTER_PARAGRAPHS.length - 1 ? "letter-p last-p" : "letter-p";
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
  // 1. Typing State Machine
  // ========================================================================
  const SPEEDS = [
    { label: "1\u00d7", mult: 1.0 },
    { label: "1.8\u00d7", mult: 0.54 },
    { label: "3\u00d7", mult: 0.28 },
    { label: "0.6\u00d7", mult: 1.65 }
  ];
  let speedIdx = 0;

  // Build ordered typing steps: title1, title2, ornament, p0..pN, signature
  const steps = [
    { kind: "text", el: titleLine1, text: LETTER_TITLE[0], baseMs: 42, isTitle: true, pauseAfter: 160 },
    { kind: "text", el: titleLine2, text: LETTER_TITLE[1], baseMs: 42, isTitle: true, pauseAfter: 320 },
    { kind: "ornament", pauseAfter: 620 },
    ...LETTER_PARAGRAPHS.map((text, i) => ({
      kind: "text",
      el: pNodes[i].span,
      text,
      baseMs: 22,
      isTitle: false,
      pauseAfter: i === LETTER_PARAGRAPHS.length - 1 ? 520 : 340
    })),
    { kind: "signature" }
  ];

  let stepIndex = 0;
  let charIndex = 0;
  let isPaused = false;
  let isFinished = false;
  let timerId = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2100);
  }

  function updatePlayPauseUI() {
    if (isFinished) {
      playPauseLabel.textContent = "Play";
      iconPause.setAttribute("hidden", "");
      iconPlay.removeAttribute("hidden");
      btnPlayPause.setAttribute("aria-label", "Play letter again");
      btnPlayPause.disabled = false;
      return;
    }
    if (isPaused) {
      playPauseLabel.textContent = "Resume";
      iconPause.setAttribute("hidden", "");
      iconPlay.removeAttribute("hidden");
      btnPlayPause.setAttribute("aria-label", "Resume typing");
      caret.classList.add("paused");
    } else {
      playPauseLabel.textContent = "Pause";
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
    const jitter = (Math.random() - 0.5) * 14;
    let ms = baseMs + jitter;
    if (ch === "." || ch === "!" || ch === "?") ms += 240;
    else if (ch === ";" || ch === ":") ms += 170;
    else if (ch === ",") ms += 110;
    else if (ch === " ") ms *= 0.72;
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
    if (step.el.nextSibling !== caret) {
      step.el.after(caret);
    }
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
      charIndex = 0;
      scheduleNext(Math.round(step.pauseAfter * SPEEDS[speedIdx].mult));
      return;
    }

    if (step.kind === "signature") {
      caret.remove();
      signatureWrap.classList.remove("revealed");
      // Force reflow so replay restarts animation cleanly
      void signatureWrap.offsetWidth;
      signatureWrap.classList.add("writing");
      // Trigger a soft celebratory snow flutter near the signature corner
      const rect = signatureWrap.getBoundingClientRect();
      spawnBurst(rect.left + rect.width * 0.45, rect.top + rect.height * 0.45, 22, true);
      finishTyping(false);
      return;
    }

    // Text step
    attachCaret(step);
    const ch = step.text[charIndex];
    step.el.textContent += ch;
    charIndex++;

    if (charIndex >= step.text.length) {
      stepIndex++;
      charIndex = 0;
      scheduleNext(Math.round(step.pauseAfter * SPEEDS[speedIdx].mult));
    } else {
      scheduleNext(delayForChar(ch, step.baseMs));
    }
  }

  function finishTyping(instant) {
    clearTimer();
    isFinished = true;
    isPaused = false;
    caret.remove();
    if (instant) {
      titleLine1.textContent = LETTER_TITLE[0];
      titleLine2.textContent = LETTER_TITLE[1];
      ornament.classList.add("drawn", "instant");
      LETTER_PARAGRAPHS.forEach((txt, i) => {
        pNodes[i].span.textContent = txt;
      });
      signatureWrap.classList.remove("writing");
      signatureWrap.classList.add("revealed");
    }
    updatePlayPauseUI();
  }

  function resetAndStart() {
    clearTimer();
    stepIndex = 0;
    charIndex = 0;
    isPaused = false;
    isFinished = false;
    titleLine1.textContent = "";
    titleLine2.textContent = "";
    ornament.classList.remove("drawn", "instant");
    pNodes.forEach(({ span }) => { span.textContent = ""; });
    signatureWrap.classList.remove("writing", "revealed");
    caret.remove();
    updatePlayPauseUI();
    scheduleNext(340);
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
  // 2. Interactive 60fps Snowfall Canvas
  // ========================================================================
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });

  const SNOW_MODES = [
    { key: "gentle", label: "Snow", count: 74, speed: 1.0, active: true },
    { key: "flurry", label: "Flurry", count: 148, speed: 1.48, active: true },
    { key: "off", label: "Off", count: 0, speed: 0, active: false }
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
  let hintFaded = false;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlake(randomY) {
    const layer = Math.random(); // 0..1 depth: back bokeh -> mid -> foreground crisp crystal
    const isCrystal = layer > 0.86;
    const isBokeh = layer < 0.28;
    const radius = isCrystal
      ? 3.8 + Math.random() * 3.4
      : isBokeh
        ? 1.4 + Math.random() * 2.2
        : 1.8 + Math.random() * 2.4;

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
      alpha: isBokeh ? 0.24 + Math.random() * 0.22 : isCrystal ? 0.66 + Math.random() * 0.28 : 0.42 + Math.random() * 0.36,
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
    ctx.lineWidth = Math.max(0.85, r * 0.16);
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

  function spawnBurst(cx, cy, count, golden) {
    if (SNOW_MODES[snowModeIdx].key === "off" && !golden) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 3.1;
      const isStar = Math.random() < 0.34;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 0.85,
        r: isStar ? 3.5 + Math.random() * 3.2 : 1.5 + Math.random() * 2.5,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.06,
        isCrystal: isStar,
        warm: golden ? Math.random() < 0.72 : Math.random() < 0.35
      });
    }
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

        // Interactive gentle cursor breeze parting nearby flakes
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

    // Celebratory / interactive click snow bursts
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

    rafSnowId = requestAnimationFrame(animateSnow);
  }

  let rafSnowId = null;
  let rafParId = null;

  // ========================================================================
  // 3. Gentle 3D Card Parallax & Pointer Wind
  // ========================================================================
  let lastPointerX = null;
  let tiltTargetX = 0;
  let tiltTargetY = 0;
  let tiltCurX = 0;
  let tiltCurY = 0;
  let parTargetX = 0;
  let parTargetY = 0;
  let parCurX = 0;
  let parCurY = 0;
  let bgParTargetX = 0;
  let bgParTargetY = 0;
  let bgParCurX = 0;
  let bgParCurY = 0;
  let sheenTargetX = 28;
  let sheenTargetY = 22;
  let sheenCurX = 28;
  let sheenCurY = 22;

  function updateParallax() {
    if (document.hidden) {
      rafParId = null;
      return;
    }
    if (!prefersReducedMotion && finePointer && width > 820) {
      tiltCurX += (tiltTargetX - tiltCurX) * 0.08;
      tiltCurY += (tiltTargetY - tiltCurY) * 0.08;
      parCurX += (parTargetX - parCurX) * 0.08;
      parCurY += (parTargetY - parCurY) * 0.08;
      bgParCurX += (bgParTargetX - bgParCurX) * 0.06;
      bgParCurY += (bgParTargetY - bgParCurY) * 0.06;
      sheenCurX += (sheenTargetX - sheenCurX) * 0.08;
      sheenCurY += (sheenTargetY - sheenCurY) * 0.08;

      const rootStyle = document.documentElement.style;
      cardStage.style.setProperty("--tilt-x", `${tiltCurX.toFixed(3)}deg`);
      cardStage.style.setProperty("--tilt-y", `${tiltCurY.toFixed(3)}deg`);
      cardStage.style.setProperty("--par-x", `${parCurX.toFixed(2)}px`);
      cardStage.style.setProperty("--par-y", `${parCurY.toFixed(2)}px`);
      rootStyle.setProperty("--bg-par-x", `${bgParCurX.toFixed(2)}px`);
      rootStyle.setProperty("--bg-par-y", `${bgParCurY.toFixed(2)}px`);
      cardStage.style.setProperty("--sheen-x", `${sheenCurX.toFixed(1)}%`);
      cardStage.style.setProperty("--sheen-y", `${sheenCurY.toFixed(1)}%`);
    }
    rafParId = requestAnimationFrame(updateParallax);
  }

  const finePointer = window.matchMedia("(pointer: fine)").matches;

  window.addEventListener("pointermove", (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (lastPointerX !== null) {
      const dv = (e.clientX - lastPointerX) * 0.06;
      windTarget = Math.max(-2.6, Math.min(2.6, windTarget + dv));
    }
    lastPointerX = e.clientX;

    if (finePointer && width > 820) {
      const nx = (e.clientX / width - 0.5) * 2;
      const ny = (e.clientY / height - 0.5) * 2;
      tiltTargetY = nx * 2.6;
      tiltTargetX = -ny * 2.2;
      parTargetX = nx * 7.5;
      parTargetY = ny * 5.5;
      bgParTargetX = nx * 4.5;
      bgParTargetY = ny * 3.5;
      sheenTargetX = Math.max(0, Math.min(100, (e.clientX / width) * 100));
      sheenTargetY = Math.max(0, Math.min(100, (e.clientY / height) * 100));
    }
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    pointerX = -9999;
    pointerY = -9999;
    lastPointerX = null;
    tiltTargetX = 0;
    tiltTargetY = 0;
    parTargetX = 0;
    parTargetY = 0;
    bgParTargetX = 0;
    bgParTargetY = 0;
    sheenTargetX = 28;
    sheenTargetY = 22;
  });

  // Tap/click anywhere outside controls for a flurry burst
  document.addEventListener("click", (e) => {
    if (e.target.closest(".controls")) return;
    spawnBurst(e.clientX, e.clientY, 18, false);
  });

  // Pause animation loops when tab/in-app browser is backgrounded (saves iPhone battery)
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      if (rafSnowId === null) rafSnowId = requestAnimationFrame(animateSnow);
      if (rafParId === null && finePointer) rafParId = requestAnimationFrame(updateParallax);
    }
  });

  // ========================================================================
  // 4. Controls & Keyboard Shortcuts
  // ========================================================================
  btnPlayPause.addEventListener("click", togglePause);
  btnReplay.addEventListener("click", () => {
    resetAndStart();
    showToast("Replaying letter");
  });
  btnFull.addEventListener("click", () => {
    finishTyping(true);
    showToast("Showing full letter");
  });
  btnSpeed.addEventListener("click", () => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    speedLabel.textContent = SPEEDS[speedIdx].label;
    showToast(`Speed: ${SPEEDS[speedIdx].label}`);
  });
  btnSnow.addEventListener("click", () => {
    snowModeIdx = (snowModeIdx + 1) % SNOW_MODES.length;
    const mode = SNOW_MODES[snowModeIdx];
    snowLabel.textContent = mode.label;
    btnSnow.classList.toggle("active", mode.active);
    syncFlakeCount();
    showToast(mode.active ? `Snow: ${mode.label}` : "Snow paused");
  });
  btnLights.addEventListener("click", () => {
    const on = document.body.classList.toggle("lights-on");
    btnLights.classList.toggle("active", on);
    showToast(on ? "Fairy lights on" : "Fairy lights off");
  });
  btnShare.addEventListener("click", async () => {
    const shareData = {
      title: "He Had No Crown — A Christmas Letter",
      text: "He had no crown, yet He was the King of Heaven and Earth. Merry Christmas!",
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Card link copied!");
      } else {
        showToast("Copy the URL bar to share");
      }
    } catch {
      // User dismissed native share dialog
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.target.closest("button, input, textarea")) return;
    if (e.code === "Space") { e.preventDefault(); togglePause(); }
    else if (e.key === "r" || e.key === "R") { resetAndStart(); }
    else if (e.key === "f" || e.key === "F") { finishTyping(true); }
    else if (e.key === "s" || e.key === "S") { btnSnow.click(); }
    else if (e.key === "l" || e.key === "L") { btnLights.click(); }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    syncFlakeCount();
    scheduleFit();
  });

  // Also handle iOS Safari orientation changes cleanly
  window.addEventListener("orientationchange", () => {
    setTimeout(() => {
      resizeCanvas();
      syncFlakeCount();
      fitCard();
    }, 200);
  });

  // ========================================================================
  // 5. Boot
  // ========================================================================
  resizeCanvas();
  syncFlakeCount();
  fitCard();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitCard);
  }
  snowLabel.textContent = SNOW_MODES[snowModeIdx].label;
  btnSnow.classList.toggle("active", SNOW_MODES[snowModeIdx].active);
  speedLabel.textContent = SPEEDS[speedIdx].label;

  rafSnowId = requestAnimationFrame(animateSnow);
  if (finePointer) rafParId = requestAnimationFrame(updateParallax);

  const params = new URLSearchParams(window.location.search);
  const startFull = params.has("full") || prefersReducedMotion;

  if (startFull) {
    finishTyping(true);
  } else {
    updatePlayPauseUI();
    scheduleNext(460);
  }
})();
