/* =========================================================
   Personalize Everything Here (Optional!)
   ========================================================= */
const CONFIG = {
  recipientName: "Masuma",
  senderName: "Always yours",
  senderForCertificate: "someone who adores you",
  heroSubtitle:
    "Out of every ordinary day, every crowded room, and every fleeting moment — my heart somehow always finds its way back to you.",
  reasons: [
    {
      num: "01",
      title: "Your Effortless Smile",
      icon: "✨",
      text: "One genuine smile from you can turn my whole day around in half a second.",
    },
    {
      num: "02",
      title: "The Peace You Bring",
      icon: "🕊️",
      text: "When the world feels loud and rushed, talking to you feels like finally coming home.",
    },
    {
      num: "03",
      title: "Your Kind Heart",
      icon: "💗",
      text: "The quiet care you show in the smallest things is honestly my favorite thing about you.",
    },
    {
      num: "04",
      title: "Your Laugh",
      icon: "🌸",
      text: "It's dangerously contagious. Hearing you laugh instantly becomes the highlight of my week.",
    },
    {
      num: "05",
      title: "The Way You Think",
      icon: "🌙",
      text: "Every conversation with you feels effortless, warm, and way too short.",
    },
    {
      num: "06",
      title: "Simply Being You",
      icon: "💍",
      text: "I don't just like the idea of us — I adore who you truly are, every single day.",
    },
  ],
  letterParagraphs: [
    "I kept thinking about how to put into words what you've come to mean to me, and somehow every ordinary sentence felt too small.",
    "You have this rare magic of making simple moments feel unforgettable. A short conversation with you lingers in my mind all day; a little smile from you stays with me even longer.",
    "I love how easy it is to be myself around you, how deeply I look forward to every moment we share, and how effortlessly you became my favorite person.",
    "So I made this little corner of the internet just for you — to tell you honestly, wholeheartedly, and maybe a tiny bit playfully, that I don't want to imagine my best days without you in them.",
  ],
  dateOptions: [
    { id: "dinner", label: "Candlelight Dinner 🕯️" },
    { id: "coffee", label: "Coffee & Long Walk ☕" },
    { id: "sunset", label: "Sunset Drive 🌅" },
    { id: "movie", label: "Movie & Snacks Night 🍿" },
  ],
  noButtonLines: [
    "Are you sure?",
    "Think again, Masuma 🥺",
    "Nice try!",
    "Wrong button!",
    "Still nope!",
    "Catch me if you can 😜",
    "Plot twist: broken!",
    "Okay stop chasing me 😂",
    "Your heart knows YES!",
    "Almost got me!",
    "Fine… YES! 💕",
  ],
  noStatusMessages: [
    "Wait… did your finger just slip? Let's pretend I didn't see that.",
    "Error 404: Rejection not found for Masuma. Please try the prettier button.",
    "That button is strictly decorative. My heart only accepts one answer.",
    "Whoa! It dodged again! Even the browser knows we're meant to be.",
    "Look how much bigger the YES button is getting. It's practically waving at you.",
    "I've asked the universe, the stars, and the CSS layout — they all vote YES.",
    "You're really determined! Good thing my feelings for you are even more stubborn.",
    "Plot twist: that button is running out of hiding spots…",
    "Okay, this cardio is impressive, Masuma — now reward us both and click YES.",
    "One more tap and the 'No' button joins Team Yes forever!",
    "Victory! Both buttons now agree with my heart.",
  ],
};

/* =========================================================
   State & Helpers
   ========================================================= */
const state = {
  dodgeCount: 0,
  noConverted: false,
  selectedPlan: CONFIG.dateOptions[0].label,
  musicPlaying: false,
  musicTimer: null,
  audioCtx: null,
};

const MAX_DODGES_BEFORE_CONVERT = 10;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function formatToday() {
  return new Date().toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/* =========================================================
   Hydrate Content From CONFIG
   ========================================================= */
function hydrateContent() {
  $$(".js-recipient").forEach((el) => {
    el.textContent = CONFIG.recipientName;
  });

  const heroSubtitle = $("#heroSubtitle");
  if (heroSubtitle) heroSubtitle.textContent = CONFIG.heroSubtitle;

  const signatureName = $("#signatureName");
  if (signatureName) signatureName.textContent = CONFIG.senderName;

  const certSender = $("#certSender");
  if (certSender) certSender.textContent = CONFIG.senderForCertificate;

  const todayStr = formatToday();
  const letterDate = $("#letterDate");
  const certDate = $("#certDate");
  if (letterDate) letterDate.textContent = todayStr;
  if (certDate) certDate.textContent = todayStr;

  const sealInitials = $(".seal-initials");
  if (sealInitials && CONFIG.recipientName) {
    sealInitials.textContent = CONFIG.recipientName.trim().charAt(0).toUpperCase();
  }

  // Render Reasons Flip Cards
  const reasonsGrid = $("#reasonsGrid");
  if (reasonsGrid) {
    reasonsGrid.innerHTML = CONFIG.reasons
      .map(
        (item, idx) => `
      <button type="button" class="reason-card reveal" style="transition-delay:${idx * 70}ms" aria-pressed="false">
        <div class="reason-card-inner">
          <div class="reason-face reason-front">
            <span class="reason-number">${item.num}</span>
            <h3 class="reason-front-title">${item.title}</h3>
            <span class="reason-tap-hint">Tap to reveal</span>
          </div>
          <div class="reason-face reason-back">
            <span class="reason-back-icon" aria-hidden="true">${item.icon}</span>
            <p class="reason-back-text">${item.text}</p>
          </div>
        </div>
      </button>
    `
      )
      .join("");

    reasonsGrid.querySelectorAll(".reason-card").forEach((card) => {
      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
      });
    });
  }

  // Render Love Letter Paragraphs
  const letterBody = $("#letterBody");
  if (letterBody) {
    letterBody.innerHTML = CONFIG.letterParagraphs.map((p) => `<p>${p}</p>`).join("");
  }

  // Render Celebration Date Picker Chips
  const dateOptionsEl = $("#dateOptions");
  const certPlan = $("#certPlan");
  if (dateOptionsEl) {
    dateOptionsEl.innerHTML = CONFIG.dateOptions
      .map(
        (opt, i) => `
      <button
        type="button"
        class="date-chip ${i === 0 ? "is-selected" : ""}"
        role="radio"
        aria-checked="${i === 0 ? "true" : "false"}"
        data-plan="${opt.label}"
      >${opt.label}</button>
    `
      )
      .join("");

    dateOptionsEl.querySelectorAll(".date-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        dateOptionsEl.querySelectorAll(".date-chip").forEach((c) => {
          c.classList.remove("is-selected");
          c.setAttribute("aria-checked", "false");
        });
        chip.classList.add("is-selected");
        chip.setAttribute("aria-checked", "true");
        state.selectedPlan = chip.dataset.plan;
        if (certPlan) certPlan.textContent = state.selectedPlan;
      });
    });
  }
  if (certPlan) certPlan.textContent = state.selectedPlan;
}

/* =========================================================
   Gentle Romantic Music Box (Pure Web Audio API)
   ========================================================= */
function playNote(ctx, freq, startTime, duration, volume = 0.045) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startTime);

  // Add subtle harmonic shimmer
  const overtone = ctx.createOscillator();
  const overtoneGain = ctx.createGain();
  overtone.type = "triangle";
  overtone.frequency.setValueAtTime(freq * 2, startTime);
  overtoneGain.gain.setValueAtTime(0.001, startTime);
  overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.25, startTime + 0.02);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.85);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  overtone.connect(overtoneGain);
  gain.connect(ctx.destination);
  overtoneGain.connect(ctx.destination);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + duration + 0.05);
  overtone.stop(startTime + duration + 0.05);
}

function scheduleMelodyLoop() {
  if (!state.musicPlaying || !state.audioCtx) return;
  const ctx = state.audioCtx;
  if (ctx.state === "suspended") ctx.resume();

  // Warm dreamy Fmaj7 -> Dm7 -> Bbmaj7 -> C6 music-box arpeggio
  const notes = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    233.08, 349.23, 440.0, 587.33, 440.0, 349.23,
    261.63, 392.0, 440.0, 523.25, 659.25, 523.25,
  ];
  const step = 0.56;
  const now = ctx.currentTime + 0.04;

  notes.forEach((freq, i) => {
    playNote(ctx, freq, now + i * step, 1.85, i % 6 === 0 ? 0.05 : 0.036);
  });

  state.musicTimer = setTimeout(scheduleMelodyLoop, notes.length * step * 1000 - 80);
}

function startMusic() {
  try {
    if (!state.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      state.audioCtx = new AudioCtx();
    }
    state.musicPlaying = true;
    updateMusicUI();
    clearTimeout(state.musicTimer);
    scheduleMelodyLoop();
  } catch {
    // Gracefully ignore audio errors on restricted devices
  }
}

function stopMusic() {
  state.musicPlaying = false;
  clearTimeout(state.musicTimer);
  updateMusicUI();
}

function updateMusicUI() {
  const toggle = $("#musicToggle");
  const label = $("#musicLabel");
  if (!toggle || !label) return;
  toggle.classList.toggle("is-playing", state.musicPlaying);
  toggle.setAttribute("aria-pressed", String(state.musicPlaying));
  label.textContent = state.musicPlaying ? "Music On" : "Music Off";
}

function initMusicToggle() {
  const toggle = $("#musicToggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    if (state.musicPlaying) stopMusic();
    else startMusic();
  });
}

/* =========================================================
   Stage 1: Wax-Sealed Envelope Opening
   ========================================================= */
function initEnvelope() {
  const wrapper = $("#envelopeWrapper");
  const envelope = $("#envelope");
  const sealBtn = $("#openEnvelopeBtn");
  const stage = $("#envelopeStage");
  const main = $("#mainExperience");

  let opened = false;

  const openLetter = () => {
    if (opened) return;
    opened = true;
    wrapper.classList.add("is-open");

    // Gently start music on first user gesture
    startMusic();

    // Small celebration sparkle on opening
    burstConfetti(32, window.innerWidth / 2, window.innerHeight / 2);

    setTimeout(() => {
      main.classList.remove("hidden");
      main.setAttribute("aria-hidden", "false");
      stage.classList.add("is-leaving");
      initScrollReveals();
    }, 1050);

    setTimeout(() => {
      stage.classList.add("hidden");
    }, 1950);
  };

  sealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openLetter();
  });
  envelope.addEventListener("click", openLetter);
}

/* =========================================================
   Scroll Reveal & Active Chapter Nav
   ========================================================= */
function initScrollReveals() {
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Nav dots highlighting
  const sections = ["hero", "reasons", "letter", "proposal"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const dots = $$(".nav-dot");

  if ("IntersectionObserver" in window && sections.length) {
    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dots.forEach((dot) => {
              dot.classList.toggle("active", dot.dataset.target === entry.target.id);
            });
          }
        });
      },
      { threshold: 0.45 }
    );
    sections.forEach((sec) => secObserver.observe(sec));
  }
}

/* =========================================================
   Chapter 4: The Un-Rejectable Proposal Logic!
   ========================================================= */
function initProposalLogic() {
  const yesBtn = $("#yesBtn");
  const noBtn = $("#noBtn");
  const arena = $("#buttonArena");
  const note = $("#proposalNote");
  const dodgeMeter = $("#dodgeMeter");
  const dodgeBadge = $("#dodgeBadge");
  const mascotSvg = $("#mascotSvg");
  const microCaption = $("#microCaption");
  const proposalCard = $("#proposalCard");
  const celebrationCard = $("#celebrationCard");
  const celebrationStats = $("#celebrationStats");

  function setMascotMood(mood) {
    if (!mascotSvg) return;
    mascotSvg.classList.remove("mood-hopeful", "mood-surprised", "mood-plead", "mood-happy");
    mascotSvg.classList.add(`mood-${mood}`);
  }

  function moveNoButtonAway() {
    if (state.noConverted) return;

    state.dodgeCount += 1;
    const count = state.dodgeCount;

    // Update badge
    dodgeMeter.classList.remove("hidden");
    dodgeBadge.textContent = `Rejection attempts blocked: ${count}`;

    // Update note & mascot mood
    const msgIndex = Math.min(count - 1, CONFIG.noStatusMessages.length - 1);
    note.textContent = CONFIG.noStatusMessages[msgIndex];

    const labelIndex = Math.min(count - 1, CONFIG.noButtonLines.length - 1);
    noBtn.textContent = CONFIG.noButtonLines[labelIndex];

    if (count === 1 || count === 2) {
      setMascotMood("surprised");
    } else if (count < MAX_DODGES_BEFORE_CONVERT) {
      setMascotMood("plead");
    } else {
      setMascotMood("happy");
    }

    // Grow the YES button progressively so it becomes irresistibly inviting
    const maxYesScale = window.innerWidth < 560 ? 1.3 : 1.54;
    const yesScale = Math.min(1 + count * 0.065, maxYesScale);
    yesBtn.style.transform = `scale(${yesScale})`;

    // Convert "No" into a second "YES" button after enough playful tries
    if (count >= MAX_DODGES_BEFORE_CONVERT) {
      state.noConverted = true;
      noBtn.classList.remove("is-roaming");
      noBtn.classList.add("is-converted");
      noBtn.style.left = "";
      noBtn.style.top = "";
      noBtn.style.transform = "scale(1)";
      noBtn.textContent = "Okay, YES! 💕";
      noBtn.setAttribute("aria-label", "Okay, Yes!");
      microCaption.textContent =
        "(Mission accomplished: 100% of buttons now vote YES for Masuma.)";
      return;
    }

    // Keep roaming inside the button arena bounds without overlapping YES button center
    noBtn.classList.add("is-roaming");
    const arenaRect = arena.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const noWidth = noBtn.offsetWidth || 130;
    const noHeight = noBtn.offsetHeight || 48;

    const pad = 10;
    const maxX = Math.max(pad, arenaRect.width - noWidth - pad);
    const maxY = Math.max(pad, arenaRect.height - noHeight - pad);

    // Ensure arena grows a little taller on first dodge so there's playful room
    if (arena.offsetHeight < 230) {
      arena.style.minHeight = "240px";
    }

    const yesRel = {
      left: yesRect.left - arenaRect.left - 18,
      right: yesRect.right - arenaRect.left + 18,
      top: yesRect.top - arenaRect.top - 14,
      bottom: yesRect.bottom - arenaRect.top + 14,
    };

    const curLeft = parseFloat(noBtn.style.left) || 0;
    const curTop = parseFloat(noBtn.style.top) || 0;

    let chosenX = pad;
    let chosenY = pad;
    let found = false;

    for (let attempt = 0; attempt < 28; attempt++) {
      const candX = pad + Math.random() * Math.max(1, maxX - pad);
      const candY = pad + Math.random() * Math.max(1, maxY - pad);

      const overlapsYes =
        candX < yesRel.right &&
        candX + noWidth > yesRel.left &&
        candY < yesRel.bottom &&
        candY + noHeight > yesRel.top;

      const farEnoughFromCurrent =
        Math.hypot(candX - curLeft, candY - curTop) > 75 || attempt > 18;

      if (!overlapsYes && farEnoughFromCurrent) {
        chosenX = candX;
        chosenY = candY;
        found = true;
        break;
      }
    }

    if (!found) {
      chosenX = curLeft < maxX / 2 ? maxX : pad;
      chosenY = curTop < maxY / 2 ? maxY : pad;
    }

    const noScale = Math.max(0.84, 1 - count * 0.018);
    noBtn.style.left = `${chosenX}px`;
    noBtn.style.top = `${chosenY}px`;
    noBtn.style.transform = `scale(${noScale})`;

    // Quick playful wiggle feedback on mouse move / dodge
    if (count === 4) {
      microCaption.textContent = "(Told you the 'No' button is shy. Try YES!)";
    } else if (count === 7) {
      microCaption.textContent = "(Fun fact: nobody has ever successfully clicked 'No' here.)";
    }
  }

  function triggerYesCelebration() {
    setMascotMood("happy");
    proposalCard.classList.add("hidden");
    celebrationCard.classList.remove("hidden");

    if (state.dodgeCount === 0) {
      celebrationStats.textContent = "Zero hesitation — instant YES! Pure legend status.";
    } else if (state.dodgeCount === 1) {
      celebrationStats.textContent = `After just 1 playful dodge, you clicked YES!`;
    } else {
      celebrationStats.textContent = `After ${state.dodgeCount} playful attempts to resist, love won!`;
    }

    // Multiple confetti bursts for joyful finale
    burstConfetti(140, window.innerWidth / 2, window.innerHeight * 0.35);
    setTimeout(() => burstConfetti(90, window.innerWidth * 0.25, window.innerHeight * 0.4), 320);
    setTimeout(() => burstConfetti(90, window.innerWidth * 0.75, window.innerHeight * 0.4), 620);

    celebrationCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // YES Button
  yesBtn.addEventListener("click", triggerYesCelebration);

  // NO Button — dodges on hover (mouse), tap (touch), focus+click, and click
  noBtn.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && !state.noConverted) {
      moveNoButtonAway();
    }
  });

  noBtn.addEventListener(
    "touchstart",
    (e) => {
      if (!state.noConverted) {
        e.preventDefault();
        moveNoButtonAway();
      }
    },
    { passive: false }
  );

  noBtn.addEventListener("click", (e) => {
    if (state.noConverted) {
      triggerYesCelebration();
    } else {
      e.preventDefault();
      moveNoButtonAway();
    }
  });

  // Celebration Actions
  $("#celebrateMoreBtn")?.addEventListener("click", () => {
    burstConfetti(120, Math.random() * window.innerWidth * 0.6 + window.innerWidth * 0.2, window.innerHeight * 0.32);
  });

  $("#copyReplyBtn")?.addEventListener("click", async () => {
    const toast = $("#copyToast");
    const msg = `Yes! I saw your proposal website and I said YES! Let's go for ${state.selectedPlan} soon!`;
    try {
      await navigator.clipboard.writeText(msg);
      toast.textContent = "Copied! Paste it in a message and make their day.";
    } catch {
      toast.textContent = `Here's your message: "${msg}"`;
    }
    setTimeout(() => {
      toast.textContent = "";
    }, 5000);
  });

  $("#replayBtn")?.addEventListener("click", () => {
    state.dodgeCount = 0;
    state.noConverted = false;
    noBtn.classList.remove("is-roaming", "is-converted");
    noBtn.style.left = "";
    noBtn.style.top = "";
    noBtn.style.transform = "";
    noBtn.textContent = "No";
    noBtn.setAttribute("aria-label", "No button");
    yesBtn.style.transform = "";
    arena.style.minHeight = "";
    dodgeMeter.classList.add("hidden");
    note.textContent = "No pressure… except my heart is cheering for one very specific button.";
    microCaption.textContent = '(Disclaimer: The "No" button is legally required to be shy.)';
    setMascotMood("hopeful");

    celebrationCard.classList.add("hidden");
    proposalCard.classList.remove("hidden");
    proposalCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* =========================================================
   Canvas 1: Floating Rose Petals & Soft Bokeh
   ========================================================= */
function initAmbientCanvas() {
  const canvas = $("#ambientCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticle(startAnywhere = true) {
    const isPetal = Math.random() > 0.35;
    return {
      x: Math.random() * width,
      y: startAnywhere ? Math.random() * height : -20,
      size: isPetal ? 6 + Math.random() * 8 : 2 + Math.random() * 4,
      speedY: isPetal ? 0.35 + Math.random() * 0.55 : 0.12 + Math.random() * 0.25,
      speedX: (Math.random() - 0.5) * 0.45,
      swayOffset: Math.random() * Math.PI * 2,
      swayAmp: 0.4 + Math.random() * 0.8,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      alpha: isPetal ? 0.2 + Math.random() * 0.28 : 0.25 + Math.random() * 0.3,
      type: isPetal ? "petal" : "spark",
      color: isPetal
        ? Math.random() > 0.5
          ? "244, 152, 175"
          : "232, 114, 145"
        : "212, 163, 89",
    };
  }

  resize();
  window.addEventListener("resize", resize);

  const count = Math.min(34, Math.max(16, Math.floor(window.innerWidth / 44)));
  particles = Array.from({ length: count }, () => createParticle(true));

  if (prefersReduced) {
    particles.forEach((p) => drawParticle(ctx, p));
    return;
  }

  function drawParticle(c, p) {
    c.save();
    c.translate(p.x, p.y);
    c.rotate(p.rotation);
    if (p.type === "petal") {
      c.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      c.beginPath();
      c.moveTo(0, -p.size);
      c.bezierCurveTo(p.size, -p.size * 0.6, p.size * 0.9, p.size * 0.8, 0, p.size);
      c.bezierCurveTo(-p.size * 0.9, p.size * 0.8, -p.size, -p.size * 0.6, 0, -p.size);
      c.fill();
    } else {
      c.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      c.beginPath();
      c.arc(0, 0, p.size, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  let tick = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    tick += 0.015;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick + p.swayOffset) * p.swayAmp * 0.45;
      p.rotation += p.rotSpeed;

      if (p.y > height + 30 || p.x < -30 || p.x > width + 30) {
        particles[i] = createParticle(false);
      }
      drawParticle(ctx, particles[i]);
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* =========================================================
   Canvas 2: Heart & Gold Celebration Confetti
   ========================================================= */
const confettiPieces = [];
let confettiRunning = false;

function burstConfetti(count, originX, originY) {
  const canvas = $("#confettiCanvas");
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const palette = ["#e04d73", "#ff8aa6", "#c83358", "#d4a359", "#f4d28b", "#ffd6e0", "#ffffff"];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 9;
    confettiPieces.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (3 + Math.random() * 4),
      size: 6 + Math.random() * 7,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.22,
      alpha: 1,
      shape: Math.random() > 0.42 ? "heart" : "rect",
      gravity: 0.17 + Math.random() * 0.08,
    });
  }

  if (!confettiRunning) {
    confettiRunning = true;
    animateConfetti();
  }
}

function drawMiniHeart(ctx, size) {
  ctx.beginPath();
  const s = size * 0.55;
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(s * 1.4, -s * 0.8, s * 1.6, s * 1.1, 0, s * 2.0);
  ctx.bezierCurveTo(-s * 1.6, s * 1.1, -s * 1.4, -s * 0.8, 0, s * 0.4);
  ctx.fill();
}

function animateConfetti() {
  const canvas = $("#confettiCanvas");
  if (!canvas) {
    confettiRunning = false;
    return;
  }
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = confettiPieces.length - 1; i >= 0; i--) {
    const p = confettiPieces[i];
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    p.alpha -= 0.008;

    if (p.alpha <= 0 || p.y > canvas.height + 40) {
      confettiPieces.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;

    if (p.shape === "heart") {
      drawMiniHeart(ctx, p.size);
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
    }
    ctx.restore();
  }

  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiRunning = false;
  }
}

/* =========================================================
   Boot
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initAmbientCanvas();
  initMusicToggle();
  initEnvelope();
  initProposalLogic();
});
