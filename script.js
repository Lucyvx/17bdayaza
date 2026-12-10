/**
 * ====================================================================
 * EDITORIAL BIRTHDAY ENGINE
 * ====================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  // ==================================================================
  // 0. CUSTOM MAGNETIC CURSOR & MAGNETIC BUTTONS (DESKTOP)
  // ==================================================================
  const customCursor = document.getElementById("customCursor");
  const cursorLabel = document.getElementById("cursorLabel");

  if (hasFinePointer && !prefersReducedMotion && customCursor) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;

    window.addEventListener("pointermove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const tickCursor = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      customCursor.style.left = `${curX}px`;
      customCursor.style.top = `${curY}px`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("pointerenter", () => {
        cursorLabel.textContent = el.dataset.cursor;
        customCursor.classList.add("is-active");
      });
      el.addEventListener("pointerleave", () => {
        customCursor.classList.remove("is-active");
      });
    });

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // ==================================================================
  // 1. WEB AUDIO API SOUND EFFECTS
  // ==================================================================
  const SFX = (() => {
    let ctx = null;
    const getCtx = () => {
      if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    };

    const playTone = (freq, type, duration, gainVal = 0.12, slideTo = null) => {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + duration);
      }
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    };

    return {
      pop: () => playTone(520, "sine", 0.12, 0.14, 880),
      boing: () => playTone(260, "triangle", 0.18, 0.14, 490),
      whoosh: () => playTone(320, "sine", 0.2, 0.09, 110),
      fanfare: () => {
        [523.25, 659.25, 783.99, 1046.5].forEach((note, idx) => {
          setTimeout(() => playTone(note, "triangle", 0.28, 0.11), idx * 90);
        });
      }
    };
  })();

  // ==================================================================
  // 2. CONFETTI & CURSOR TRAIL
  // ==================================================================
  const confettiCanvas = document.getElementById("confettiCanvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  const trailCanvas = document.getElementById("trailCanvas");
  const trailCtx = trailCanvas.getContext("2d");

  let confettiPieces = [];
  let trailParticles = [];

  function resizeGlobalCanvases() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;
  }
  resizeGlobalCanvases();
  window.addEventListener("resize", resizeGlobalCanvases);

  const CONFETTI_COLORS = ["#E84A27", "#F3C65F", "#8FB996", "#141413", "#EAE5DC"];

  function launchConfetti(count = 95, originX = window.innerWidth / 2, originY = window.innerHeight * 0.45) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 10;
      confettiPieces.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 6 + Math.random() * 6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        life: 1
      });
    }
  }

  if (!prefersReducedMotion) {
    window.addEventListener("pointermove", (e) => {
      if (Math.random() > 0.6) return;
      trailParticles.push({
        x: e.clientX,
        y: e.clientY,
        size: 2 + Math.random() * 2,
        color: "#E84A27",
        alpha: 0.55,
        vy: -0.4 - Math.random() * 0.6
      });
    });
  }

  function animateGlobalEffects() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter((p) => p.life > 0.02 && p.y < confettiCanvas.height + 40);
    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.life -= 0.008;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rot * Math.PI) / 180);
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }

    trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    trailParticles = trailParticles.filter((t) => t.alpha > 0.05);
    for (const t of trailParticles) {
      t.y += t.vy;
      t.alpha -= 0.04;
      trailCtx.save();
      trailCtx.globalAlpha = t.alpha;
      trailCtx.fillStyle = t.color;
      trailCtx.beginPath();
      trailCtx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
      trailCtx.fill();
      trailCtx.restore();
    }

    requestAnimationFrame(animateGlobalEffects);
  }
  if (!prefersReducedMotion) requestAnimationFrame(animateGlobalEffects);

  // ==================================================================
  // 3. MUSIC PLAYER
  // ==================================================================
  const bgMusic = document.getElementById("bgMusic");
  const vinylDisc = document.getElementById("vinylDisc");
  const playIcon = document.getElementById("playIcon");
  const pauseIcon = document.getElementById("pauseIcon");
  const unmutedIcon = document.getElementById("unmutedIcon");
  const mutedIcon = document.getElementById("mutedIcon");

  bgMusic.src = CONFIG.audio.src;
  bgMusic.volume = CONFIG.audio.initialVolume;
  document.getElementById("musicTitleText").textContent = CONFIG.audio.title;

  function syncMusicUI() {
    const playing = !bgMusic.paused;
    vinylDisc.classList.toggle("spinning", playing);
    playIcon.classList.toggle("hidden", playing);
    pauseIcon.classList.toggle("hidden", !playing);
    unmutedIcon.classList.toggle("hidden", bgMusic.muted);
    mutedIcon.classList.toggle("hidden", !bgMusic.muted);
  }

  function startMusicSmoothly() {
    bgMusic.play().then(syncMusicUI).catch(() => {});
  }

  function togglePlay() {
    if (bgMusic.paused) startMusicSmoothly();
    else {
      bgMusic.pause();
      syncMusicUI();
    }
  }

  document.getElementById("vinylToggleBtn").addEventListener("click", togglePlay);
  document.getElementById("playPauseBtn").addEventListener("click", togglePlay);
  document.getElementById("muteBtn").addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    syncMusicUI();
  });

  // ==================================================================
  // 4. OPENING INTRO + RUNAWAY BUTTON + SCROLL REVEALS
  // ==================================================================
  const introScreen = document.getElementById("introScreen");
  const mainApp = document.getElementById("mainApp");
  const introYesBtn = document.getElementById("introYesBtn");
  const introNoBtn = document.getElementById("introNoBtn");
  const dodgeFeedback = document.getElementById("dodgeFeedback");
  const giftSvg = document.querySelector(".kawaii-gift-svg");

  document.getElementById("introBadge").textContent = CONFIG.intro.badge;
  document.getElementById("introTitle").textContent = CONFIG.intro.title;
  document.getElementById("introQuestion").textContent = CONFIG.intro.question;
  introYesBtn.textContent = CONFIG.intro.yesBtn;
  introNoBtn.textContent = CONFIG.intro.noBtn;

  let dodgeCount = 0;
  function dodgeRunawayButton() {
    SFX.boing();
    const maxX = Math.min(130, window.innerWidth * 0.28);
    const maxY = 80;
    const rx = (Math.random() * 2 - 1) * maxX;
    const ry = (Math.random() * 2 - 1) * maxY;
    introNoBtn.style.transform = `translate(${rx}px, ${ry}px)`;

    const taunts = CONFIG.intro.noBtnTaunts;
    dodgeFeedback.textContent = taunts[dodgeCount % taunts.length];
    dodgeCount++;
  }

  introNoBtn.addEventListener("pointerenter", dodgeRunawayButton);
  introNoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dodgeRunawayButton();
  });

  function setupScrollReveals() {
    const sections = document.querySelectorAll(".reveal-on-scroll");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  introYesBtn.addEventListener("click", () => {
    SFX.fanfare();
    giftSvg.classList.add("opened");
    launchConfetti(110);
    startMusicSmoothly();

    setTimeout(() => {
      introScreen.classList.add("fade-out");
      setTimeout(() => {
        introScreen.classList.add("hidden");
        mainApp.classList.remove("main-hidden");
        resizeFlameCanvas();
        setupScrollReveals();
      }, 420);
    }, 350);
  });

  // ==================================================================
  // 5. INTERACTIVE CAKE & FLAME CANVAS
  // ==================================================================
  document.getElementById("cakeRecipientName").textContent = `${CONFIG.recipientName}.`;
  document.getElementById("cakeInstructionText").textContent = CONFIG.cake.instruction;
  document.getElementById("wishText").textContent = CONFIG.cake.wishMessage;

  const cakeStage = document.getElementById("cakeStage");
  const flameCanvas = document.getElementById("flameCanvas");
  const flameCtx = flameCanvas.getContext("2d");
  const candleToast = document.getElementById("candleToast");
  const wishBanner = document.getElementById("wishBanner");
  const cakeMouth = document.getElementById("cakeMouth");
  const turboFanBtn = document.getElementById("turboFanBtn");
  const relightBtn = document.getElementById("relightBtn");

  const CANDLE_TIPS = [
    { x: 158, y: 46 },
    { x: 184, y: 42 },
    { x: 210, y: 38 },
    { x: 236, y: 42 },
    { x: 262, y: 46 }
  ];

  let candles = [];
  let smokeParticles = [];
  let allBlown = false;

  function initCandles() {
    candles = CANDLE_TIPS.map((pos, idx) => ({
      id: idx,
      svgX: pos.x,
      svgY: pos.y,
      lit: true,
      flickerOffset: Math.random() * 10
    }));
    allBlown = false;
    wishBanner.classList.add("hidden");
    relightBtn.classList.add("hidden");
    turboFanBtn.classList.remove("hidden");
    candleToast.textContent = "";
    cakeMouth.setAttribute("d", "M200 186 Q210 195 220 186");
  }
  initCandles();

  function resizeFlameCanvas() {
    const rect = cakeStage.getBoundingClientRect();
    if (!rect.width) return;
    flameCanvas.width = rect.width;
    flameCanvas.height = rect.height;
  }
  window.addEventListener("resize", resizeFlameCanvas);

  function extinguishCandle(candle) {
    if (!candle.lit) return;
    candle.lit = false;
    SFX.whoosh();

    const scaleX = flameCanvas.width / 420;
    const scaleY = flameCanvas.height / 340;
    const px = candle.svgX * scaleX;
    const py = (candle.svgY - 12) * scaleY;

    for (let i = 0; i < 12; i++) {
      smokeParticles.push({
        x: px + (Math.random() - 0.5) * 8,
        y: py,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -1.2 - Math.random() * 1.5,
        radius: 4 + Math.random() * 5,
        alpha: 0.7
      });
    }

    const blownCount = candles.filter((c) => !c.lit).length;
    const reactions = CONFIG.cake.blowReactions;
    candleToast.textContent = reactions[Math.min(blownCount - 1, reactions.length - 1)];

    if (blownCount === candles.length && !allBlown) {
      allBlown = true;
      SFX.fanfare();
      cakeMouth.setAttribute("d", "M196 184 Q210 202 224 184 Z");
      launchConfetti(130);
      bgMusic.volume = CONFIG.audio.peakVolume;
      wishBanner.classList.remove("hidden");
      turboFanBtn.classList.add("hidden");
      relightBtn.classList.remove("hidden");
    }
  }

  function handleCakePointer(e) {
    if (allBlown) return;
    const rect = flameCanvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const scaleX = flameCanvas.width / 420;
    const scaleY = flameCanvas.height / 340;

    for (const c of candles) {
      if (!c.lit) continue;
      const cx = c.svgX * scaleX;
      const cy = (c.svgY - 14) * scaleY;
      if (Math.hypot(px - cx, py - cy) < 28 * scaleX) {
        extinguishCandle(c);
      }
    }
  }

  flameCanvas.addEventListener("pointermove", handleCakePointer);
  flameCanvas.addEventListener("pointerdown", handleCakePointer);

  turboFanBtn.addEventListener("click", () => {
    candles.filter((c) => c.lit).forEach((c, idx) => {
      setTimeout(() => extinguishCandle(c), idx * 140);
    });
  });

  relightBtn.addEventListener("click", () => {
    SFX.pop();
    initCandles();
  });

  document.getElementById("extraConfettiBtn").addEventListener("click", () => {
    SFX.fanfare();
    launchConfetti(120);
  });

  document.getElementById("goToGiftsBtn").addEventListener("click", () => {
    SFX.pop();
    document.getElementById("sceneGifts").scrollIntoView({ behavior: "smooth" });
  });

  function renderFlames(time) {
    if (flameCanvas.width > 0) {
      flameCtx.clearRect(0, 0, flameCanvas.width, flameCanvas.height);
      const scaleX = flameCanvas.width / 420;
      const scaleY = flameCanvas.height / 340;

      for (const c of candles) {
        if (!c.lit) continue;
        const x = c.svgX * scaleX;
        const y = c.svgY * scaleY;
        const wobble = prefersReducedMotion ? 0 : Math.sin(time * 0.012 + c.flickerOffset) * 2.5 * scaleX;
        const h = 22 * scaleY;
        const w = 9 * scaleX;

        const grad = flameCtx.createRadialGradient(x + wobble, y - h * 0.5, 1, x, y - h * 0.4, h * 1.15);
        grad.addColorStop(0, "rgba(243, 198, 95, 0.95)");
        grad.addColorStop(0.5, "rgba(232, 74, 39, 0.65)");
        grad.addColorStop(1, "rgba(232, 74, 39, 0)");
        flameCtx.fillStyle = grad;
        flameCtx.beginPath();
        flameCtx.arc(x, y - h * 0.45, h, 0, Math.PI * 2);
        flameCtx.fill();

        flameCtx.fillStyle = "#E84A27";
        flameCtx.beginPath();
        flameCtx.moveTo(x, y - h);
        flameCtx.quadraticCurveTo(x + w + wobble, y - h * 0.35, x, y);
        flameCtx.quadraticCurveTo(x - w + wobble, y - h * 0.35, x, y - h);
        flameCtx.fill();

        flameCtx.fillStyle = "#F3C65F";
        flameCtx.beginPath();
        flameCtx.moveTo(x, y - h * 0.65);
        flameCtx.quadraticCurveTo(x + w * 0.5 + wobble * 0.5, y - h * 0.25, x, y - 2);
        flameCtx.quadraticCurveTo(x - w * 0.5 + wobble * 0.5, y - h * 0.25, x, y - h * 0.65);
        flameCtx.fill();
      }

      smokeParticles = smokeParticles.filter((s) => s.alpha > 0.02);
      for (const s of smokeParticles) {
        s.x += s.vx;
        s.y += s.vy;
        s.radius += 0.15;
        s.alpha -= 0.018;
        flameCtx.fillStyle = `rgba(107, 104, 96, ${s.alpha})`;
        flameCtx.beginPath();
        flameCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        flameCtx.fill();
      }
    }
    requestAnimationFrame(renderFlames);
  }
  requestAnimationFrame(renderFlames);

  // ==================================================================
  // 6. 3D TILT MYSTERY GIFT VAULT
  // ==================================================================
  document.getElementById("giftsTitle").textContent = CONFIG.gifts.title;
  document.getElementById("giftsSubtitle").textContent = CONFIG.gifts.subtitle;
  const giftBoxesGrid = document.getElementById("giftBoxesGrid");

  CONFIG.gifts.items.forEach((gift) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gift-card";
    card.innerHTML = `
      <div class="gift-emoji-wrap">🎁</div>
      <span class="gift-label">${gift.label}</span>
      <h3 class="gift-title">Tap to Unbox</h3>
      <p class="gift-desc">See what's inside.</p>
    `;

    if (hasFinePointer && !prefersReducedMotion) {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 12;
        const ry = (x - 0.5) * 12;
        card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    }

    card.addEventListener("click", (e) => {
      if (card.classList.contains("is-opened")) return;
      card.classList.add("is-opened");
      SFX.pop();
      launchConfetti(45, e.clientX, e.clientY);

      card.querySelector(".gift-emoji-wrap").textContent = gift.emoji;
      card.querySelector(".gift-title").textContent = gift.title;
      card.querySelector(".gift-desc").textContent = gift.desc;
    });

    giftBoxesGrid.appendChild(card);
  });

  // ==================================================================
  // 7. PERSONAL NOTE & REACTIONS
  // ==================================================================
  document.getElementById("cardTitle").textContent = CONFIG.card.title;
  document.getElementById("cardSubtitle").textContent = CONFIG.card.subtitle;
  document.getElementById("cardSender").textContent = CONFIG.card.sender;

  const cardBody = document.getElementById("cardBody");
  CONFIG.card.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    cardBody.appendChild(p);
  });

  const floatingReactions = document.getElementById("floatingReactions");
  const reactionStatus = document.getElementById("reactionStatus");
  const hugCountEl = document.getElementById("hugCount");
  let hugCount = 0;

  document.querySelectorAll(".react-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.pop();
      const emoji = btn.dataset.emoji;
      const label = btn.dataset.label;

      if (emoji === "🙌") {
        hugCount++;
        hugCountEl.textContent = hugCount;
        reactionStatus.textContent =
          hugCount > 4
            ? `RESPECT LEVEL ${hugCount}X. APPRECIATED.`
            : `RESPECT SENT (${hugCount}X) 🙌`;
      } else {
        reactionStatus.textContent = `REACTION LOGGED // ${label.toUpperCase()} ${emoji}`;
      }

      if (!prefersReducedMotion) {
        for (let i = 0; i < 6; i++) {
          const span = document.createElement("span");
          span.className = "reaction-float";
          span.textContent = emoji;
          span.style.left = `${15 + Math.random() * 70}%`;
          span.style.bottom = `${10 + Math.random() * 20}%`;
          span.style.animationDelay = `${i * 0.08}s`;
          floatingReactions.appendChild(span);
          span.addEventListener("animationend", () => span.remove());
        }
      }
    });
  });

  document.getElementById("backToTopBtn").addEventListener("click", () => {
    SFX.pop();
    document.getElementById("sceneCake").scrollIntoView({ behavior: "smooth" });
  });

  // ==================================================================
  // 8. MACBOOK-STYLE 17TH PHOTO BOOTH
  // ==================================================================
  const goToBoothBtn = document.getElementById("goToBoothBtn");
  if (goToBoothBtn) {
    goToBoothBtn.addEventListener("click", () => {
      SFX.pop();
      document.getElementById("sceneBooth").scrollIntoView({ behavior: "smooth" });
    });
  }

  document.getElementById("boothTitle").textContent = CONFIG.photobooth.title;
  document.getElementById("boothSubtitle").textContent = CONFIG.photobooth.subtitle;

  const boothVideo = document.getElementById("boothVideo");
  const boothPlaceholder = document.getElementById("boothPlaceholder");
  const startCameraBtn = document.getElementById("startCameraBtn");
  const uploadPhotoInput = document.getElementById("uploadPhotoInput");
  const captureStripBtn = document.getElementById("captureStripBtn");
  const mirrorToggleBtn = document.getElementById("mirrorToggleBtn");
  const boothCountdown = document.getElementById("boothCountdown");
  const boothFlash = document.getElementById("boothFlash");
  const shotIndicator = document.getElementById("shotIndicator");
  const stripCanvas = document.getElementById("stripCanvas");
  const stripCtx = stripCanvas.getContext("2d");
  const downloadStripBtn = document.getElementById("downloadStripBtn");
  const resetBoothBtn = document.getElementById("resetBoothBtn");

  let activeFilter = "none";
  let activeFrame = "cream";
  let isMirrored = true;
  let isCapturing = false;
  let capturedShots = [];

  const FRAME_THEMES = {
    cream: { bg: "#F4F1EA", text: "#141413", accent: "#E84A27", border: "#D6D0C4" },
    ink: { bg: "#141413", text: "#F4F1EA", accent: "#E84A27", border: "#2E2D2B" },
    vermilion: { bg: "#E84A27", text: "#FFFFFF", accent: "#F3C65F", border: "#CF3D1D" },
    butter: { bg: "#F3C65F", text: "#141413", accent: "#E84A27", border: "#D9AC45" }
  };

  function drawEmptyStrip() {
    const theme = FRAME_THEMES[activeFrame];
    const W = stripCanvas.width;
    const H = stripCanvas.height;
    stripCtx.fillStyle = theme.bg;
    stripCtx.fillRect(0, 0, W, H);

    stripCtx.strokeStyle = theme.border;
    stripCtx.lineWidth = 4;
    stripCtx.strokeRect(10, 10, W - 20, H - 20);

    for (let i = 0; i < 3; i++) {
      const y = 28 + i * 240;
      stripCtx.fillStyle = "rgba(128, 128, 128, 0.14)";
      stripCtx.fillRect(28, y, W - 56, 220);
      stripCtx.fillStyle = theme.text;
      stripCtx.globalAlpha = 0.45;
      stripCtx.font = "600 13px 'JetBrains Mono', monospace";
      stripCtx.textAlign = "center";
      stripCtx.fillText(`SHOT 0${i + 1}`, W / 2, y + 115);
      stripCtx.globalAlpha = 1;
    }

    stripCtx.fillStyle = theme.text;
    stripCtx.font = "italic 28px 'Instrument Serif', Georgia, serif";
    stripCtx.textAlign = "center";
    stripCtx.fillText("Azza • Chapter 17", W / 2, H - 62);

    stripCtx.fillStyle = theme.accent;
    stripCtx.font = "500 11px 'JetBrains Mono', monospace";
    stripCtx.fillText("BIRTHDAY PHOTO BOOTH // 2026", W / 2, H - 36);
  }

  function renderStripFromShots() {
    if (capturedShots.length === 0) {
      drawEmptyStrip();
      downloadStripBtn.classList.add("disabled-link");
      downloadStripBtn.removeAttribute("href");
      return;
    }

    const theme = FRAME_THEMES[activeFrame];
    const W = stripCanvas.width;
    const H = stripCanvas.height;
    stripCtx.fillStyle = theme.bg;
    stripCtx.fillRect(0, 0, W, H);

    stripCtx.strokeStyle = theme.border;
    stripCtx.lineWidth = 4;
    stripCtx.strokeRect(10, 10, W - 20, H - 20);

    capturedShots.forEach((shotCanvas, i) => {
      const y = 28 + i * 240;
      stripCtx.save();
      stripCtx.filter = activeFilter;
      stripCtx.drawImage(shotCanvas, 28, y, W - 56, 220);
      stripCtx.restore();
    });

    stripCtx.fillStyle = theme.text;
    stripCtx.font = "italic 28px 'Instrument Serif', Georgia, serif";
    stripCtx.textAlign = "center";
    stripCtx.fillText("Azza • Chapter 17", W / 2, H - 62);

    stripCtx.fillStyle = theme.accent;
    stripCtx.font = "500 11px 'JetBrains Mono', monospace";
    stripCtx.fillText("BIRTHDAY PHOTO BOOTH // 2026", W / 2, H - 36);

    downloadStripBtn.href = stripCanvas.toDataURL("image/png");
    downloadStripBtn.classList.remove("disabled-link");
  }

  drawEmptyStrip();

  document.querySelectorAll("#filterChips .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.pop();
      document.querySelectorAll("#filterChips .chip-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.dataset.filter;
      boothVideo.style.filter = activeFilter;
      if (capturedShots.length > 0) renderStripFromShots();
    });
  });

  document.querySelectorAll("#frameChips .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.pop();
      document.querySelectorAll("#frameChips .chip-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFrame = btn.dataset.frame;
      renderStripFromShots();
    });
  });

  mirrorToggleBtn.addEventListener("click", () => {
    SFX.pop();
    isMirrored = !isMirrored;
    boothVideo.classList.toggle("unmirrored", !isMirrored);
    mirrorToggleBtn.textContent = `Mirror: ${isMirrored ? "ON" : "OFF"}`;
  });

  const cameraSelect = document.getElementById("cameraSelect");
  let activeStream = null;

  function stopCurrentStream() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
  }

  function isVirtualCamera(label = "") {
    return /obs|virtual|snap|loom|ndi|camtwist|manycam|epoccam/i.test(label);
  }

  function isPreferredWebcam(label = "") {
    return /facetime|macbook|built-in|integrated|webcam|hd camera/i.test(label);
  }

  async function openCameraById(deviceId) {
    stopCurrentStream();
    const videoConstraints = deviceId
      ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 960 } }
      : { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } };

    activeStream = await navigator.mediaDevices.getUserMedia({
      video: videoConstraints,
      audio: false
    });
    boothVideo.srcObject = activeStream;
    await boothVideo.play().catch(() => {});
  }

  async function populateCameraList(currentDeviceId) {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const videoDevices = devices.filter((d) => d.kind === "videoinput");
    cameraSelect.innerHTML = "";

    videoDevices.forEach((dev, idx) => {
      const opt = document.createElement("option");
      opt.value = dev.deviceId;
      opt.textContent = dev.label || `Camera ${idx + 1}`;
      if (dev.deviceId === currentDeviceId) opt.selected = true;
      cameraSelect.appendChild(opt);
    });

    cameraSelect.classList.toggle("hidden", videoDevices.length === 0);
    return videoDevices;
  }

  cameraSelect.addEventListener("change", async () => {
    if (!cameraSelect.value) return;
    SFX.pop();
    try {
      await openCameraById(cameraSelect.value);
    } catch {
      // Ignore switch failure
    }
  });

  startCameraBtn.addEventListener("click", async () => {
    SFX.pop();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      boothPlaceholder.querySelector("p").textContent = "Camera API not available in this browser. Try uploading a photo instead!";
      return;
    }
    try {
      await openCameraById(null);
      const currentTrack = activeStream?.getVideoTracks()[0];
      const currentLabel = currentTrack?.label || "";
      const currentId = currentTrack?.getSettings()?.deviceId || "";

      const videoDevices = await populateCameraList(currentId);
      const realCams = videoDevices.filter((d) => !isVirtualCamera(d.label));
      const preferredCam = realCams.find((d) => isPreferredWebcam(d.label)) || realCams[0];

      if (preferredCam && (isVirtualCamera(currentLabel) || preferredCam.deviceId !== currentId)) {
        await openCameraById(preferredCam.deviceId);
        cameraSelect.value = preferredCam.deviceId;
      }

      boothPlaceholder.classList.add("hidden");
      captureStripBtn.disabled = false;
    } catch {
      boothPlaceholder.querySelector("p").textContent = "Camera permission denied or unavailable. You can upload a photo instead!";
    }
  });

  function grabFrameToCanvas(sourceEl, srcW, srcH, mirror) {
    const off = document.createElement("canvas");
    off.width = 608;
    off.height = 440;
    const octx = off.getContext("2d");

    const targetRatio = off.width / off.height;
    const srcRatio = srcW / srcH;
    let sx = 0, sy = 0, sw = srcW, sh = srcH;
    if (srcRatio > targetRatio) {
      sw = srcH * targetRatio;
      sx = (srcW - sw) / 2;
    } else {
      sh = srcW / targetRatio;
      sy = (srcH - sh) / 2;
    }

    if (mirror) {
      octx.translate(off.width, 0);
      octx.scale(-1, 1);
    }
    octx.drawImage(sourceEl, sx, sy, sw, sh, 0, 0, off.width, off.height);
    return off;
  }

  uploadPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      SFX.fanfare();
      const frame = grabFrameToCanvas(img, img.naturalWidth, img.naturalHeight, false);
      capturedShots = [frame, frame, frame];
      renderStripFromShots();
      launchConfetti(60);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  });

  function waitMs(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  captureStripBtn.addEventListener("click", async () => {
    if (isCapturing || !boothVideo.srcObject) return;
    isCapturing = true;
    captureStripBtn.disabled = true;
    capturedShots = [];
    shotIndicator.classList.remove("hidden");

    for (let shot = 1; shot <= 3; shot++) {
      shotIndicator.textContent = `SHOT ${shot} / 3`;
      boothCountdown.classList.remove("hidden");
      for (let count = 3; count >= 1; count--) {
        boothCountdown.textContent = count;
        SFX.pop();
        await waitMs(700);
      }
      boothCountdown.classList.add("hidden");

      boothFlash.classList.remove("is-flashing");
      void boothFlash.offsetWidth;
      boothFlash.classList.add("is-flashing");
      SFX.whoosh();

      const frame = grabFrameToCanvas(boothVideo, boothVideo.videoWidth || 640, boothVideo.videoHeight || 480, isMirrored);
      capturedShots.push(frame);
      renderStripFromShots();
      await waitMs(450);
    }

    shotIndicator.classList.add("hidden");
    SFX.fanfare();
    launchConfetti(90);
    isCapturing = false;
    captureStripBtn.disabled = false;
  });

  resetBoothBtn.addEventListener("click", () => {
    SFX.pop();
    capturedShots = [];
    renderStripFromShots();
  });
});
