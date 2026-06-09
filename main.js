const MOVE_LIBRARY = {
  handsUp: {
    id: "handsUp",
    name: "Manos arriba",
    short: "Arriba",
    emoji: "🙌",
    colorVar: "--pose-up",
    colorFallback: "#4ed8ff",
    joints: {
      head: [0.5, 0.18],
      shoulderL: [0.4, 0.31],
      shoulderR: [0.6, 0.31],
      elbowL: [0.35, 0.2],
      elbowR: [0.65, 0.2],
      handL: [0.31, 0.1],
      handR: [0.69, 0.1],
      hipL: [0.44, 0.58],
      hipR: [0.56, 0.58],
      kneeL: [0.45, 0.76],
      kneeR: [0.55, 0.76],
      footL: [0.45, 0.93],
      footR: [0.55, 0.93]
    }
  },

  handsDown: {
    id: "handsDown",
    name: "Brazos abajo",
    short: "Abajo",
    emoji: "🫶",
    colorVar: "--pose-down",
    colorFallback: "#52d5a2",
    joints: {
      head: [0.5, 0.18],
      shoulderL: [0.4, 0.31],
      shoulderR: [0.6, 0.31],
      elbowL: [0.39, 0.47],
      elbowR: [0.61, 0.47],
      handL: [0.41, 0.66],
      handR: [0.59, 0.66],
      hipL: [0.44, 0.58],
      hipR: [0.56, 0.58],
      kneeL: [0.45, 0.76],
      kneeR: [0.55, 0.76],
      footL: [0.45, 0.93],
      footR: [0.55, 0.93]
    }
  },

  leanLeft: {
    id: "leanLeft",
    name: "Lado en swing",
    short: "Swing",
    emoji: "💃",
    colorVar: "--pose-left",
    colorFallback: "#ff76b7",
    joints: {
      head: [0.46, 0.18],
      shoulderL: [0.35, 0.31],
      shoulderR: [0.56, 0.28],
      elbowL: [0.26, 0.38],
      elbowR: [0.64, 0.41],
      handL: [0.2, 0.52],
      handR: [0.73, 0.28],
      hipL: [0.4, 0.6],
      hipR: [0.54, 0.56],
      kneeL: [0.44, 0.77],
      kneeR: [0.54, 0.75],
      footL: [0.43, 0.93],
      footR: [0.58, 0.93]
    }
  },

  centerHit: {
    id: "centerHit",
    name: "Centro brillante",
    short: "Centro",
    emoji: "✨",
    colorVar: "--pose-center",
    colorFallback: "#ffd36e",
    joints: {
      head: [0.5, 0.18],
      shoulderL: [0.4, 0.31],
      shoulderR: [0.6, 0.31],
      elbowL: [0.46, 0.42],
      elbowR: [0.54, 0.42],
      handL: [0.49, 0.5],
      handR: [0.51, 0.5],
      hipL: [0.44, 0.58],
      hipR: [0.56, 0.58],
      kneeL: [0.45, 0.76],
      kneeR: [0.55, 0.76],
      footL: [0.45, 0.93],
      footR: [0.55, 0.93]
    }
  }
};

const MOVE_IDS = Object.keys(MOVE_LIBRARY);

const KEY_TO_MOVE = {
  "1": "handsUp",
  "2": "handsDown",
  "3": "leanLeft",
  "4": "centerHit"
};

const MOVEMENT_SOUNDS = {
  handsUp: {
    name: "campana ascendente",
    tones: [
      { freq: 620, endFreq: 760, duration: 0.08, gain: 0.048, type: "sine", start: 0 },
      { freq: 920, duration: 0.09, gain: 0.034, type: "triangle", start: 0.055 }
    ]
  },

  handsDown: {
    name: "bajo suave",
    tones: [
      { freq: 330, endFreq: 245, duration: 0.12, gain: 0.05, type: "triangle", start: 0 },
      { freq: 165, duration: 0.09, gain: 0.032, type: "sine", start: 0.04 }
    ]
  },

  leanLeft: {
    name: "swing lateral",
    tones: [
      { freq: 440, endFreq: 570, duration: 0.11, gain: 0.043, type: "sawtooth", start: 0 },
      { freq: 570, endFreq: 500, duration: 0.08, gain: 0.032, type: "triangle", start: 0.075 }
    ]
  },

  centerHit: {
    name: "brillo central",
    tones: [
      { freq: 880, duration: 0.07, gain: 0.044, type: "sine", start: 0 },
      { freq: 1320, duration: 0.1, gain: 0.026, type: "triangle", start: 0.035 },
      { freq: 1760, duration: 0.07, gain: 0.018, type: "sine", start: 0.075 }
    ]
  }
};

const CONFIG = {
  initialLevel: 1,
  initialSequenceLength: 3,
  bpmMin: 70,
  bpmMax: 140,
  defaultBpm: 90,
  successDelayMs: 900,
  basePoseId: "handsDown",
  demoReturnToBase: true
};

const state = {
  bpm: CONFIG.defaultBpm,
  level: CONFIG.initialLevel,
  sequenceLength: CONFIG.initialSequenceLength,
  sequence: [],
  playerInput: [],
  currentDemoIndex: -1,
  streak: 0,
  score: 0,
  success: 0,
  fail: 0,
  lastResult: null,
  phase: "idle",
  inputLocked: true,
  audioEnabled: true
};

const ui = {
  canvas: document.getElementById("refCanvas"),
  phasePill: document.getElementById("phasePill"),
  phaseValue: document.getElementById("phaseValue"),
  stepValue: document.getElementById("stepValue"),
  levelValue: document.getElementById("levelValue"),
  lengthValue: document.getElementById("lengthValue"),
  streakValue: document.getElementById("streakValue"),
  scoreValue: document.getElementById("scoreValue"),
  successValue: document.getElementById("successValue"),
  failValue: document.getElementById("failValue"),
  statusBox: document.getElementById("statusBox"),
  statusText: document.getElementById("statusText"),
  inputText: document.getElementById("inputText"),
  currentMoveHint: document.getElementById("currentMoveHint"),
  tempoHint: document.getElementById("tempoHint"),
  bpmInput: document.getElementById("bpm"),
  bpmLabel: document.getElementById("bpmLabel"),
  sequenceTrack: document.getElementById("sequenceTrack"),
  memoryFill: document.getElementById("memoryFill"),
  roundObjective: document.getElementById("roundObjective"),
  startRoundBtn: document.getElementById("startRoundBtn"),
  replayBtn: document.getElementById("replayBtn"),
  clearInputBtn: document.getElementById("clearInputBtn"),
  resetBtn: document.getElementById("resetBtn"),
  soundToggle: document.getElementById("soundToggle"),
  moveButtons: [...document.querySelectorAll(".move-btn")]
};

if (!ui.canvas) {
  throw new Error("No se encontró el canvas principal #refCanvas.");
}

const ctx = ui.canvas.getContext("2d");

let audioCtx = null;
let currentPose = clonePose(MOVE_LIBRARY[CONFIG.basePoseId].joints);
let animationFrameId = null;
let demoTimeouts = [];
let successTimeoutId = null;

/* =========================
   AUDIO
========================= */

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  return audioCtx;
}

async function resumeAudioIfNeeded() {
  try {
    const ctxAudio = ensureAudio();

    if (ctxAudio.state === "suspended") {
      await ctxAudio.resume();
    }
  } catch (error) {
    console.warn("No se pudo reanudar el audio.", error);
  }
}

function playTone({ freq, endFreq = null, duration = 0.08, gain = 0.04, type = "sine", start = 0 }) {
  if (!state.audioEnabled) return;

  try {
    const ctxAudio = ensureAudio();
    const oscillator = ctxAudio.createOscillator();
    const gainNode = ctxAudio.createGain();
    const now = ctxAudio.currentTime + start;
    const attack = Math.min(0.012, duration * 0.25);
    const releaseStart = now + Math.max(attack, duration * 0.58);
    const end = now + duration;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, now);

    if (endFreq) {
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), end);
    }

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(gain, now + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, end);

    oscillator.connect(gainNode);
    gainNode.connect(ctxAudio.destination);

    oscillator.start(now);
    oscillator.stop(end + 0.02);
  } catch (error) {
    /* Si el audio falla, el juego sigue. El drama técnico no fue invitado. */
  }
}

function playMovementSound(moveId) {
  const sound = MOVEMENT_SOUNDS[moveId];
  if (!sound) return;

  sound.tones.forEach((tone) => playTone(tone));
}

function playStartSound() {
  playTone({ freq: 520, duration: 0.055, gain: 0.03, type: "triangle", start: 0 });
  playTone({ freq: 720, duration: 0.07, gain: 0.032, type: "sine", start: 0.06 });
}

function playSuccessSound() {
  playTone({ freq: 640, duration: 0.08, gain: 0.04, type: "triangle", start: 0 });
  playTone({ freq: 840, duration: 0.08, gain: 0.038, type: "triangle", start: 0.075 });
  playTone({ freq: 1120, duration: 0.12, gain: 0.035, type: "sine", start: 0.15 });
}

function playErrorSound() {
  playTone({ freq: 260, endFreq: 170, duration: 0.18, gain: 0.045, type: "sawtooth", start: 0 });
  playTone({ freq: 130, duration: 0.16, gain: 0.03, type: "triangle", start: 0.04 });
}

function updateSoundToggle() {
  if (!ui.soundToggle) return;

  ui.soundToggle.classList.toggle("is-muted", !state.audioEnabled);
  ui.soundToggle.textContent = state.audioEnabled ? "🔊 Sonido" : "🔇 Silencio";
  ui.soundToggle.setAttribute("aria-pressed", String(state.audioEnabled));
}

/* =========================
   HELPERS
========================= */

function getCssColor(variableName, fallback) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(variableName)
    .trim();

  return value || fallback;
}

function clonePose(pose) {
  return JSON.parse(JSON.stringify(pose));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function secondsPerBeat() {
  return 60 / state.bpm;
}

function clearScheduledActions() {
  demoTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
  demoTimeouts = [];

  if (successTimeoutId) {
    clearTimeout(successTimeoutId);
    successTimeoutId = null;
  }
}

function getRandomMove(excludeLast = null) {
  const options = MOVE_IDS.filter((id) => id !== excludeLast);
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

function buildSequence(length) {
  const sequence = [];
  let lastMove = null;

  for (let i = 0; i < length; i += 1) {
    const moveId = getRandomMove(lastMove);
    sequence.push(moveId);
    lastMove = moveId;
  }

  return sequence;
}

function getPlayerMoveLabel(moveId) {
  if (!MOVE_LIBRARY[moveId]) return "Paso";
  return MOVE_LIBRARY[moveId].name;
}

/* =========================
   POSE ANIMATION
========================= */

function interpolatePose(fromPose, toPose, t) {
  const result = {};
  const keys = Object.keys(toPose);

  keys.forEach((key) => {
    const startPoint = fromPose[key] || toPose[key];
    const endPoint = toPose[key];

    result[key] = [
      lerp(startPoint[0], endPoint[0], t),
      lerp(startPoint[1], endPoint[1], t)
    ];
  });

  return result;
}

function animateToPose(targetPose, duration = 260) {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  const fromPose = clonePose(currentPose);
  const toPose = clonePose(targetPose);
  const start = performance.now();

  function frame(now) {
    const elapsed = now - start;
    const rawT = clamp(elapsed / duration, 0, 1);
    const easedT = 1 - Math.pow(1 - rawT, 3);

    currentPose = interpolatePose(fromPose, toPose, easedT);
    drawScene();

    if (rawT < 1) {
      animationFrameId = requestAnimationFrame(frame);
    } else {
      currentPose = clonePose(toPose);
      drawScene();
      animationFrameId = null;
    }
  }

  animationFrameId = requestAnimationFrame(frame);
}

function showBasePose() {
  animateToPose(MOVE_LIBRARY[CONFIG.basePoseId].joints, 240);
}

/* =========================
   DRAW
========================= */

function toCanvas(point) {
  return [point[0] * ui.canvas.width, point[1] * ui.canvas.height];
}

function drawBackground() {
  const w = ui.canvas.width;
  const h = ui.canvas.height;

  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#172345");
  bg.addColorStop(1, "#0d1430");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glowTop = ctx.createRadialGradient(w * 0.5, h * 0.18, 10, w * 0.5, h * 0.18, h * 0.45);
  glowTop.addColorStop(0, "rgba(78,216,255,0.18)");
  glowTop.addColorStop(1, "rgba(78,216,255,0)");
  ctx.fillStyle = glowTop;
  ctx.fillRect(0, 0, w, h);

  const floorGlow = ctx.createLinearGradient(0, h * 0.72, 0, h);
  floorGlow.addColorStop(0, "rgba(255,214,107,0.06)");
  floorGlow.addColorStop(1, "rgba(255,214,107,0.18)");
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 8; i += 1) {
    const y = (h / 8) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  for (let i = 0; i <= 10; i += 1) {
    const x = (w / 10) * i;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.88, w * 0.18, h * 0.05, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawDecorations() {
  const t = performance.now() * 0.0014;
  const particles = [
    { x: 0.16, y: 0.2, r: 8, speed: 1.0 },
    { x: 0.24, y: 0.34, r: 6, speed: 0.85 },
    { x: 0.76, y: 0.22, r: 10, speed: 1.1 },
    { x: 0.84, y: 0.42, r: 7, speed: 0.92 }
  ];

  particles.forEach((particle, index) => {
    const px = ui.canvas.width * particle.x;
    const py = ui.canvas.height * particle.y + Math.sin(t * particle.speed + index) * 10;

    ctx.save();
    ctx.fillStyle = index % 2 === 0
      ? "rgba(78,216,255,0.18)"
      : "rgba(255,214,107,0.18)";
    ctx.beginPath();
    ctx.arc(px, py, particle.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText("♪", ui.canvas.width * 0.15, ui.canvas.height * 0.14);
  ctx.fillText("♫", ui.canvas.width * 0.78, ui.canvas.height * 0.18);
  ctx.fillText("♩", ui.canvas.width * 0.83, ui.canvas.height * 0.54);
  ctx.restore();
}

function drawSilhouette(joints, color = "#4ed8ff") {
  const pairs = [
    ["head", "shoulderL"],
    ["head", "shoulderR"],
    ["shoulderL", "shoulderR"],
    ["shoulderL", "elbowL"],
    ["elbowL", "handL"],
    ["shoulderR", "elbowR"],
    ["elbowR", "handR"],
    ["shoulderL", "hipL"],
    ["shoulderR", "hipR"],
    ["hipL", "hipR"],
    ["hipL", "kneeL"],
    ["kneeL", "footL"],
    ["hipR", "kneeR"],
    ["kneeR", "footR"]
  ];

  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.strokeStyle = color;
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  pairs.forEach(([aName, bName]) => {
    const a = joints[aName];
    const b = joints[bName];
    if (!a || !b) return;

    const [ax, ay] = toCanvas(a);
    const [bx, by] = toCanvas(b);

    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  });

  ctx.restore();

  Object.entries(joints).forEach(([jointName, point]) => {
    const [x, y] = toCanvas(point);
    const size = jointName === "head" ? 14 : 10;

    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.beginPath();
    ctx.arc(x - size * 0.22, y - size * 0.22, size * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const [hlx, hly] = toCanvas(joints.hipL);
  const [hrx, hry] = toCanvas(joints.hipR);
  const bodyCenterX = (hlx + hrx) / 2;
  const bodyCenterY = (hly + hry) / 2;

  ctx.save();
  const pulse = (Math.sin(performance.now() * 0.006) + 1) / 2;
  ctx.fillStyle = `rgba(255,255,255,${0.04 + pulse * 0.08})`;
  ctx.beginPath();
  ctx.ellipse(bodyCenterX, bodyCenterY, 60 + pulse * 4, 74 + pulse * 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function getActiveMoveIdForScene() {
  if (state.phase === "demo" && state.currentDemoIndex >= 0) {
    return state.sequence[state.currentDemoIndex];
  }

  if (state.phase === "input" && state.playerInput.length > 0) {
    return state.playerInput[state.playerInput.length - 1];
  }

  return CONFIG.basePoseId;
}

function drawScene() {
  drawBackground();
  drawDecorations();

  const activeMoveId = getActiveMoveIdForScene();
  const activeMove = MOVE_LIBRARY[activeMoveId];
  const activeColor = getCssColor(activeMove.colorVar, activeMove.colorFallback);

  drawSilhouette(currentPose, activeColor);
}

/* =========================
   UI UPDATES
========================= */

function setPhase(newPhase, label) {
  state.phase = newPhase;
  ui.phaseValue.textContent = label;

  const phaseLabels = {
    idle: "⏳ Esperando inicio",
    demo: "👀 Observa la secuencia",
    input: "🎯 Tu turno",
    success: "✅ Ronda superada",
    fail: "⚠️ Casi, intenta otra vez"
  };

  ui.phasePill.textContent = phaseLabels[newPhase] || "⏳";
  updateHeaderHints();
}

function updateStatusBox(type, title, text) {
  ui.statusBox.className = `feedback-box ${type}`;
  const titleNode = ui.statusBox.querySelector("strong");
  if (titleNode) {
    titleNode.textContent = title;
  }
  ui.statusText.textContent = text;
}

function updateInputText() {
  if (!state.playerInput.length) {
    ui.inputText.textContent = "Aún no has ingresado movimientos.";
    return;
  }

  const summary = state.playerInput
    .map((moveId, index) => `${index + 1}. ${getPlayerMoveLabel(moveId)}`)
    .join(" · ");

  ui.inputText.textContent = summary;
}

function updateHeaderHints() {
  ui.tempoHint.textContent = `🎵 BPM: ${state.bpm}`;

  let moveName = "postura base";

  if (state.phase === "demo" && state.currentDemoIndex >= 0) {
    moveName = MOVE_LIBRARY[state.sequence[state.currentDemoIndex]].name;
  } else if (state.phase === "input" && state.playerInput.length > 0) {
    moveName = MOVE_LIBRARY[state.playerInput[state.playerInput.length - 1]].name;
  }

  ui.currentMoveHint.textContent = `🪄 Movimiento: ${moveName}`;
}

function createSequenceStep({ number, icon, name, active = false, done = false, hidden = false }) {
  const item = document.createElement("div");
  item.className = [
    "mini-step",
    active ? "active" : "",
    done ? "done" : "",
    hidden ? "hidden-step" : ""
  ]
    .filter(Boolean)
    .join(" ");

  item.innerHTML = `
    <span class="num">Paso ${number}</span>
    <span class="icon">${icon}</span>
    <span class="name">${name}</span>
  `;

  return item;
}

function renderSequenceTrack(activeIndex = -1) {
  ui.sequenceTrack.innerHTML = "";

  const hasSequence = state.sequence.length > 0;
  const totalSteps = hasSequence ? state.sequence.length : state.sequenceLength;
  const isDemo = state.phase === "demo";
  const isInput = state.phase === "input";
  const canRevealSequence = isDemo || state.phase === "success" || state.phase === "fail";

  for (let index = 0; index < totalSteps; index += 1) {
    const moveId = hasSequence ? state.sequence[index] : null;
    const move = moveId ? MOVE_LIBRARY[moveId] : null;

    if (isDemo && move) {
      ui.sequenceTrack.appendChild(
        createSequenceStep({
          number: index + 1,
          icon: move.emoji,
          name: move.short,
          active: index === activeIndex,
          done: index < activeIndex,
          hidden: false
        })
      );
      continue;
    }

    if (isInput) {
      const playerMoveId = state.playerInput[index];
      const hasPlayerMove = typeof playerMoveId === "string";
      const playerMove = hasPlayerMove ? MOVE_LIBRARY[playerMoveId] : null;

      ui.sequenceTrack.appendChild(
        createSequenceStep({
          number: index + 1,
          icon: hasPlayerMove ? playerMove.emoji : "•",
          name: hasPlayerMove ? playerMove.short : "Pendiente",
          active: index === state.playerInput.length,
          done: hasPlayerMove,
          hidden: !hasPlayerMove
        })
      );
      continue;
    }

    ui.sequenceTrack.appendChild(
      createSequenceStep({
        number: index + 1,
        icon: canRevealSequence && move ? move.emoji : "•",
        name: canRevealSequence && move ? move.short : "Memoria",
        active: false,
        done: state.phase === "success",
        hidden: !(canRevealSequence && move)
      })
    );
  }

  const progress = state.playerInput.length / Math.max(1, totalSteps);
  ui.memoryFill.style.width = `${clamp(progress * 100, 0, 100)}%`;
  ui.stepValue.textContent = `${Math.min(totalSteps, state.playerInput.length)} / ${totalSteps}`;
}

function updateHUD() {
  ui.levelValue.textContent = String(state.level);
  ui.lengthValue.textContent = String(state.sequenceLength);
  ui.streakValue.textContent = String(state.streak);
  ui.scoreValue.textContent = String(state.score);
  ui.successValue.textContent = String(state.success);
  ui.failValue.textContent = String(state.fail);

  updateHeaderHints();
  updateInputText();
  renderSequenceTrack(state.phase === "demo" ? state.currentDemoIndex : -1);
}

function setButtonsState() {
  const demoActive = state.phase === "demo";
  const canInput = state.phase === "input";

  ui.startRoundBtn.disabled = demoActive;
  ui.replayBtn.disabled = demoActive || state.sequence.length === 0;
  ui.clearInputBtn.disabled = !canInput || state.playerInput.length === 0;

  ui.moveButtons.forEach((button) => {
    button.disabled = !canInput;
  });
}

/* =========================
   GAME FLOW
========================= */

function prepareNewRound() {
  state.playerInput = [];
  state.currentDemoIndex = -1;
  state.inputLocked = true;

  if (!state.sequence.length || state.lastResult === "success") {
    state.sequence = buildSequence(state.sequenceLength);
  }

  ui.roundObjective.innerHTML = `
    Memoriza una secuencia de <strong>${state.sequence.length} movimientos</strong>.
    Cuando termine la demostración, repítela en el mismo orden.
  `;

  updateHUD();
  setButtonsState();
}

function playDemo() {
  clearScheduledActions();

  state.playerInput = [];
  state.currentDemoIndex = -1;
  state.inputLocked = true;

  setPhase("demo", "Observa");
  updateStatusBox(
    "info",
    "Estado de la ronda",
    "Mira con atención la secuencia. Solo la verás durante la demostración, así que toca usar memoria de verdad."
  );

  updateInputText();
  renderSequenceTrack(-1);
  setButtonsState();

  const beatMs = secondsPerBeat() * 1000;
  const holdMs = Math.max(420, beatMs * 0.82);
  const gapMs = Math.max(110, beatMs * 0.18);

  state.sequence.forEach((moveId, index) => {
    const startAt = index * (holdMs + gapMs);

    demoTimeouts.push(
      setTimeout(() => {
        state.currentDemoIndex = index;
        renderSequenceTrack(index);

        animateToPose(MOVE_LIBRARY[moveId].joints, Math.min(260, holdMs * 0.55));
        playMovementSound(moveId);
        updateHeaderHints();
      }, startAt)
    );

    if (CONFIG.demoReturnToBase) {
      demoTimeouts.push(
        setTimeout(() => {
          animateToPose(
            MOVE_LIBRARY[CONFIG.basePoseId].joints,
            Math.min(220, gapMs + 90)
          );
        }, startAt + holdMs - 40)
      );
    }
  });

  const endAt = state.sequence.length * (holdMs + gapMs) + 180;

  demoTimeouts.push(
    setTimeout(() => {
      state.currentDemoIndex = -1;
      setPhase("input", "Tu turno");
      state.inputLocked = false;

      updateStatusBox(
        "info",
        "Estado de la ronda",
        "Ahora sí: repite la secuencia completa usando botones o teclado. Ya no se muestran las respuestas, como debe ser."
      );

      renderSequenceTrack(-1);
      updateHUD();
      setButtonsState();
    }, endAt)
  );
}

function completeRoundSuccess() {
  state.success += 1;
  state.streak += 1;
  state.score += state.sequence.length * 10 + state.level * 5;
  state.lastResult = "success";
  state.inputLocked = true;
  playSuccessSound();

  setPhase("success", "Completado");
  updateStatusBox(
    "success",
    "Estado de la ronda",
    `¡Muy bien! Repetiste correctamente la secuencia completa de ${state.sequence.length} movimientos.`
  );

  ui.roundObjective.innerHTML = `
    Secuencia superada 🎉 En la siguiente ronda tendrás <strong>${state.sequenceLength + 1} pasos</strong>.
  `;

  state.level += 1;
  state.sequenceLength += 1;
  state.sequence = [];
  state.playerInput = [];

  updateHUD();
  setButtonsState();

  successTimeoutId = setTimeout(() => {
    prepareNewRound();
  }, CONFIG.successDelayMs);
}

function completeRoundFail(expectedMoveId, currentIndex) {
  state.fail += 1;
  state.streak = 0;
  state.lastResult = "fail";
  state.inputLocked = true;
  playErrorSound();

  setPhase("fail", "Error");
  updateStatusBox(
    "error",
    "Estado de la ronda",
    `Ese movimiento no iba ahí. Esperábamos "${MOVE_LIBRARY[expectedMoveId].name}" en el paso ${currentIndex + 1}.`
  );

  ui.roundObjective.innerHTML = `
    Fallaste en el paso <strong>${currentIndex + 1}</strong>. Puedes repetir la demo
    y volver a intentar la misma secuencia.
  `;

  updateHUD();
  setButtonsState();
}

function registerPlayerMove(moveId) {
  if (state.inputLocked || state.phase !== "input") {
    return;
  }

  state.playerInput.push(moveId);
  animateToPose(MOVE_LIBRARY[moveId].joints, 180);
  playMovementSound(moveId);

  const currentIndex = state.playerInput.length - 1;
  const expectedMoveId = state.sequence[currentIndex];
  const activeButton = ui.moveButtons.find((button) => button.dataset.move === moveId);

  if (activeButton) {
    activeButton.classList.add("active");
    setTimeout(() => activeButton.classList.remove("active"), 180);
  }

  updateInputText();
  updateHUD();
  setButtonsState();

  if (moveId !== expectedMoveId) {
    if (activeButton) {
      activeButton.classList.add("error");
      setTimeout(() => activeButton.classList.remove("error"), 420);
    }

    completeRoundFail(expectedMoveId, currentIndex);
    return;
  }

  if (activeButton) {
    activeButton.classList.add("correct");
    setTimeout(() => activeButton.classList.remove("correct"), 300);
  }

  updateStatusBox(
    "info",
    "Estado de la ronda",
    `Bien. Paso ${currentIndex + 1} de ${state.sequence.length} correcto. Sigue sin confiarte, que la memoria es teatrera.`
  );

  if (state.playerInput.length === state.sequence.length) {
    completeRoundSuccess();
  }
}

function clearAttempt() {
  if (state.phase !== "input") return;

  state.playerInput = [];
  showBasePose();

  updateInputText();
  updateHUD();
  setButtonsState();

  updateStatusBox(
    "info",
    "Estado de la ronda",
    "Intento limpiado. Vuelve a ingresar la secuencia desde el inicio."
  );
}

function resetGame() {
  clearScheduledActions();

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  state.bpm = Number(ui.bpmInput?.value || CONFIG.defaultBpm);
  state.level = CONFIG.initialLevel;
  state.sequenceLength = CONFIG.initialSequenceLength;
  state.sequence = [];
  state.playerInput = [];
  state.currentDemoIndex = -1;
  state.streak = 0;
  state.score = 0;
  state.success = 0;
  state.fail = 0;
  state.lastResult = null;
  state.inputLocked = true;

  setPhase("idle", "Reposo");
  showBasePose();

  updateStatusBox(
    "info",
    "Estado de la ronda",
    "Haz clic en “Iniciar ronda” para ver la secuencia inicial de tres movimientos."
  );

  ui.roundObjective.innerHTML = `
    Empieza observando. Cuando termine la demostración, usa los botones o las teclas
    <strong>1, 2, 3 y 4</strong> para repetir el orden.
  `;

  ui.bpmLabel.textContent = String(state.bpm);
  ui.tempoHint.textContent = `🎵 BPM: ${state.bpm}`;
  updateSoundToggle();

  updateHUD();
  setButtonsState();
}

/* =========================
   EVENTS
========================= */

async function handleStartRound() {
  await resumeAudioIfNeeded();
  playStartSound();
  prepareNewRound();
  playDemo();
}

async function handleReplayDemo() {
  if (!state.sequence.length) return;

  await resumeAudioIfNeeded();
  playStartSound();
  state.playerInput = [];
  updateHUD();
  playDemo();
}

function handleBpmInput(event) {
  const newBpm = clamp(Number(event.target.value), CONFIG.bpmMin, CONFIG.bpmMax);
  state.bpm = newBpm;
  ui.bpmLabel.textContent = String(newBpm);
  ui.tempoHint.textContent = `🎵 BPM: ${newBpm}`;
}

async function handleSoundToggle() {
  state.audioEnabled = !state.audioEnabled;
  updateSoundToggle();

  if (state.audioEnabled) {
    await resumeAudioIfNeeded();
    playStartSound();
  }
}

function handleMoveButtonClick(event) {
  const moveId = event.currentTarget.dataset.move;
  if (!moveId) return;
  registerPlayerMove(moveId);
}

function handleKeyDown(event) {
  const moveId = KEY_TO_MOVE[event.key];
  if (!moveId) return;

  event.preventDefault();
  registerPlayerMove(moveId);
}

function bindEvents() {
  ui.bpmInput?.addEventListener("input", handleBpmInput);
  ui.startRoundBtn?.addEventListener("click", handleStartRound);
  ui.replayBtn?.addEventListener("click", handleReplayDemo);
  ui.clearInputBtn?.addEventListener("click", clearAttempt);
  ui.resetBtn?.addEventListener("click", resetGame);
  ui.soundToggle?.addEventListener("click", handleSoundToggle);

  ui.moveButtons.forEach((button) => {
    button.addEventListener("click", handleMoveButtonClick);
  });

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("resize", drawScene);
}

/* =========================
   INIT
========================= */

function init() {
  bindEvents();
  currentPose = clonePose(MOVE_LIBRARY[CONFIG.basePoseId].joints);
  drawScene();
  resetGame();
}

document.addEventListener("DOMContentLoaded", init);