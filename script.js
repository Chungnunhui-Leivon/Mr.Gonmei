"use strict";

const config = {
  recipientName: "Gaidinglung Gonmei",
  birthdayDate: "29-November-2026",
  relationship: "Senior",
  tone: ["Heartfelt", "Mysterious", "Poetic"],
  introGreeting: `Happiest Birthday, my Abung, Gaidinglung Gonmei!

You are the most precious senior, and honestly, I don't even know where to begin. No amount of words will ever be enough to explain how much you mean to me, or how much I want to see you happy and successful in everything you commit to.

May life be generous with you, and may you never run short of reasons to believe in yourself. May you grow into a person whose worth is never measured by the opinions of others, who knows when to listen, what to hold on to, and what to leave behind.

May you find the courage to dream beyond your circumstances, the discipline to pursue those dreams, and the wisdom to choose the people and paths that bring out the best in you.`,
  diaryEntries: `Dear Abung,

You are the kind of person whose quiet strength does not need to announce itself. It is felt in kindness, in prayerful confidence, and in the way you remain yourself even when the world asks otherwise.

For this birthday, I wish you happiness, courage, success, and the freedom to become everything your heart genuinely hopes to achieve.

May every new opportunity bring you closer to the person you have always had the potential to become.`,
  wishes: "Million magic wishes to you!!!!! I wish you a lot of happiness!!",
  qualities: "The quiet strength of a gentleman.",
  miniLetters: ["Never make yourself smaller to fit into places you have outgrown."],
  hiddenWords: ["Kind", "Prayerful", "Courageous"],
  hiddenMessage: "The best way to know your worth is to see yourself through the eyes of those who cherish you.",
  mainLetter: `Happiest Birthday, my Abung, Gaidinglung Gonmei!

You are the most precious senior, and honestly, I don't even know where to begin. No amount of words will ever be enough to explain how much you mean to me, or how much I want to see you happy and successful in everything you commit to.

May life be generous with you, and may you never run short of reasons to believe in yourself. May you grow into a person whose worth is never measured by the opinions of others, who knows when to listen, what to hold on to, and what to leave behind.

May you find the courage to dream beyond your circumstances, the discipline to pursue those dreams, and the wisdom to choose the people and paths that bring out the best in you.

Let me tell you my little secret… I like you the most when you are truly yourself: a kind gentleman, a prayerful person, confident and not shaken by any external force. You are the best just as you are, and if you ever doubt it, try seeing yourself through your little sissy's eyes.

Never make yourself smaller to fit into places you have outgrown. Keep learning, keep becoming, and never give up on the things your heart genuinely wishes to achieve. And who knows, perhaps one day I'll be wishing you congratulations on becoming Dr. Gonmei!

I pray that this new chapter brings you closer to the person you have always had the potential to become.

Have a beautiful and memorable day on your special day.

With lots of love and kisses,
Your junior,`,
  finalWish: "Million magic wishes to you. I wish you a lot of happiness.",
  signature: "Your enoup Thoipi",
  photo: "assets/images/final-polaroid.jpeg",
  musicPreference: "Ambient library atmosphere",
  soundEffects: true
};

const scenes = [...document.querySelectorAll(".chapter")];
const progress = document.getElementById("progress");
const progressLabel = document.getElementById("progressLabel");
const roman = ["I", "II", "III", "IV", "V", "VI"];
let currentIndex = 0;

document.getElementById("recipientName").textContent = config.recipientName;
document.getElementById("introGreeting").textContent = config.introGreeting;
document.getElementById("diaryText").textContent = config.diaryEntries;
document.getElementById("mainLetter").textContent = config.mainLetter;
document.getElementById("signature").textContent = config.signature;
document.getElementById("finalName").textContent = config.recipientName;
document.getElementById("finalWish").textContent = config.finalWish;
document.getElementById("finalSignature").textContent = config.signature;

function goToScene(id) {
  const target = document.getElementById(id);
  if (!target) return;
  scenes.forEach(scene => scene.classList.remove("active"));
  target.classList.add("active");
  currentIndex = Number(target.dataset.index);
  progress.hidden = false;
  progressLabel.textContent = roman[currentIndex] || roman[5];
  target.scrollTo?.({ top: 0 });
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "chapter-one") animateWriting(document.getElementById("introGreeting"), 0);
  if (id === "chapter-two") animateWriting(document.getElementById("diaryText"), 9);
  if (id === "chapter-four") animateWriting(document.getElementById("mainLetter"), 12);
  if (id === "epilogue") beginEpilogue();
}

function animateWriting(element, baseDelay) {
  if (!element || element.dataset.original) return;
  element.dataset.original = element.textContent;
  const text = element.dataset.original;
  element.textContent = "";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { element.textContent = text; return; }

  let i = 0;
  const timer = setInterval(() => {
    if (element.dataset.cancelled === "true") {
      element.textContent = text;
      clearInterval(timer);
      return;
    }
    i += i % 7 === 0 ? 3 : 1;
    element.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(timer);
      element.dataset.complete = "true";
    }
  }, baseDelay || 18);
  element.dataset.timer = String(timer);
}

document.querySelectorAll(".skip-writing").forEach(button => {
  button.addEventListener("click", () => {
    const area = button.parentElement.querySelector(".handwritten-area");
    if (area) {
      area.dataset.cancelled = "true";
      area.textContent = area.dataset.original || area.textContent;
    }
  });
});

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.next !== "epilogue") playTone("page");
    goToScene(button.dataset.next);
  });
});

const envelope = document.getElementById("envelope");
const openLabel = document.getElementById("openLabel");
function openEnvelope() {
  if (envelope.classList.contains("opening")) return;
  envelope.classList.add("opening");
  openLabel.textContent = "The seal has opened";
  startAmbientMusic();
  document.getElementById("soundControl").hidden = false;
  playTone("seal");
  setTimeout(() => goToScene("chapter-one"), 1450);
}
envelope.addEventListener("click", openEnvelope);
openLabel.addEventListener("click", openEnvelope);

document.querySelectorAll(".hidden-ink").forEach(button => {
  button.addEventListener("click", () => {
    button.textContent = button.dataset.message;
    button.classList.add("revealed");
    playTone("page");
  });
});

const miniLetterButton = document.querySelector(".mini-letter");
miniLetterButton.addEventListener("click", () => {
  const content = document.querySelector(".mini-letter-content");
  const open = content.hidden;
  content.hidden = !open;
  miniLetterButton.setAttribute("aria-expanded", String(open));
  if (open) playTone("seal");
});

document.querySelectorAll("[data-choice]").forEach(button => {
  button.addEventListener("click", () => {
    const response = document.getElementById("giftResponse");
    response.textContent = button.dataset.choice === "excellent"
      ? "An excellent decision, indeed."
      : "A wise choice, good sir.";
    document.getElementById("giftActions").hidden = true;
    document.getElementById("giftBox").classList.add("opening");
    playTone("gift");
    setTimeout(() => {
      document.getElementById("manuscriptReveal").hidden = false;
    }, 1500);
  });
});

document.getElementById("openManuscript").addEventListener("click", () => {
  const cover = document.getElementById("manuscriptCover");
  const inner = document.getElementById("manuscriptInner");
  cover.style.transition = "opacity .7s ease";
  cover.style.opacity = "0";
  setTimeout(() => {
    cover.hidden = true;
    inner.hidden = false;
    playTone("page");
    animateWriting(document.getElementById("mainLetter"), 12);
  }, 700);
});

document.getElementById("revealHidden").addEventListener("click", () => {
  const message = document.getElementById("hiddenMessage");
  message.textContent = config.hiddenMessage;
  requestAnimationFrame(() => message.classList.add("revealed"));
  playTone("page");
});

function beginEpilogue() {
  playTone("page");
  const epilogue = document.getElementById("epilogue");
  const finalSentence = document.getElementById("finalSentence");
  const polaroid = document.getElementById("polaroid");
  const photo = document.getElementById("finalPhoto");
  epilogue.classList.remove("polaroid-ready", "developed");

  setTimeout(() => epilogue.classList.add("quiet"), 300);
  setTimeout(() => {
    finalSentence.style.opacity = "1";
  }, 1000);
  setTimeout(() => {
    finalSentence.style.opacity = "0";
  }, 4200);
  setTimeout(() => {
    photo.src = config.photo;
    photo.hidden = false;
    polaroid.hidden = false;
    epilogue.classList.add("polaroid-ready");
    playTone("reveal");
  }, 5000);
  setTimeout(() => {
    epilogue.classList.add("developed");
  }, 6200);
}

document.getElementById("readAgain").addEventListener("click", () => {
  goToScene("chapter-four");
  document.getElementById("epilogue").className = "scene chapter epilogue";
});

let audioContext;
let ambience;
let ambientGain;
let masterGain;
let noiseBuffer;
let muted = false;

function ensureAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  audioContext = audioContext || new AudioCtx();
  if (audioContext.state === "suspended") audioContext.resume();

  if (!masterGain) {
    const limiter = audioContext.createDynamicsCompressor();
    limiter.threshold.value = -18;
    limiter.knee.value = 12;
    limiter.ratio.value = 4;
    limiter.attack.value = .01;
    limiter.release.value = .2;
    masterGain = audioContext.createGain();
    masterGain.gain.value = muted ? 0 : .75;
    masterGain.connect(limiter);
    limiter.connect(audioContext.destination);
  }
  return true;
}

function startAmbientMusic() {
  if (ambience || config.musicPreference === "No music" || !ensureAudio()) return;

  ambientGain = audioContext.createGain();
  ambientGain.gain.value = .018;
  ambientGain.connect(masterGain);

  const frequencies = [130.81, 164.81, 196];
  ambience = frequencies.map((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.value = index === 0 ? .65 : .16;
    oscillator.connect(gain);
    gain.connect(ambientGain);
    oscillator.start();
    return oscillator;
  });

  noiseBuffer = createNoiseBuffer();
  const roomTone = audioContext.createBufferSource();
  const roomFilter = audioContext.createBiquadFilter();
  const roomGain = audioContext.createGain();
  roomTone.buffer = noiseBuffer;
  roomTone.loop = true;
  roomFilter.type = "lowpass";
  roomFilter.frequency.value = 380;
  roomGain.gain.value = .004;
  roomTone.connect(roomFilter);
  roomFilter.connect(roomGain);
  roomGain.connect(ambientGain);
  roomTone.start();
  ambience.push(roomTone);
}

function createNoiseBuffer() {
  const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function playNoise(duration, startFrequency, endFrequency, volume) {
  if (!ensureAudio() || !config.soundEffects) return;
  noiseBuffer = noiseBuffer || createNoiseBuffer();
  const now = audioContext.currentTime;
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  source.buffer = noiseBuffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(startFrequency, now);
  filter.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  filter.Q.value = .65;
  gain.gain.setValueAtTime(.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + Math.min(.06, duration / 3));
  gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  source.start(now);
  source.stop(now + duration);
}

function playChime(frequencies, volume, spacing) {
  if (!ensureAudio() || !config.soundEffects) return;
  frequencies.forEach((frequency, index) => {
    const now = audioContext.currentTime + index * spacing;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .8);
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(now);
    oscillator.stop(now + .82);
  });
}

function playTone(kind) {
  if (!ensureAudio() || !config.soundEffects) return;
  if (kind === "seal") {
    playNoise(.16, 2100, 700, .11);
    playNoise(.34, 900, 2600, .045);
  } else if (kind === "page") {
    playNoise(.72, 2200, 520, .075);
  } else if (kind === "gift") {
    playNoise(.85, 180, 1100, .07);
    playChime([392, 523.25, 659.25], .035, .16);
  } else if (kind === "reveal") {
    playChime([523.25, 659.25, 783.99, 1046.5], .04, .2);
  }
}

document.getElementById("musicToggle").addEventListener("click", () => {
  if (!ensureAudio()) return;
  muted = !muted;
  masterGain.gain.setTargetAtTime(muted ? 0 : .75, audioContext.currentTime, .08);
  document.getElementById("musicIcon").textContent = muted ? "▶" : "II";
  document.getElementById("musicToggle").setAttribute("aria-label", muted ? "Enable sound" : "Mute sound");
  document.getElementById("musicToggle").setAttribute("title", muted ? "Enable sound" : "Mute sound");
});

function initDust() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("dust");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let particles = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function resetParticle(p) {
    p.x = Math.random() * innerWidth;
    p.y = Math.random() * innerHeight;
    p.r = .4 + Math.random() * 1.2;
    p.vx = -.12 + Math.random() * .24;
    p.vy = -.08 - Math.random() * .18;
    p.a = .08 + Math.random() * .25;
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -5) resetParticle(p), p.y = innerHeight;
      ctx.beginPath();
      ctx.fillStyle = `rgba(232,217,189,${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize();
  particles = Array.from({ length: innerWidth < 700 ? 28 : 55 }, () => {
    const p = {};
    resetParticle(p);
    return p;
  });
  addEventListener("resize", resize);
  draw();
}

initDust();
