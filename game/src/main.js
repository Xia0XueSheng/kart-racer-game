/** Race state, keyboard and pointer controls, deterministic shots, and frame loop. */
import { makeRacers, updateRivals } from "./karts.js";
import { pickup, useItem } from "./items.js";
import { drawScene } from "./render.js";
import { startAudio, engine, beep } from "./audio.js";

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
const query = new URLSearchParams(location.search);
const shot = query.get("shot");
let seed = Number(query.get("seed") || 1);

function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

const racers = makeRacers();
const player = racers[0];
let mode = shot || "start";
let active = Boolean(shot && shot !== "start");
let countdown = 3;
let steer = 0;
let drift = false;
let mouse = 0;
const state = {
  mode,
  t: 0,
  racers,
  player,
  position: 1,
  time: 0,
  bestLap: 48,
  item: null,
  itemFlash: 0,
  boost: 0,
  invincible: 0,
  peel: 0,
  steer: 0,
  drift: false,
  confetti: [],
  rng: random,
};

function prepareShot() {
  if (shot === "race") {
    state.shotSpeed = 132;
    state.time = 84.6;
    player.speed = 448;
    player.progress = 7200;
    state.position = 3;
    racers.slice(1).forEach((racer, index) => {
      racer.progress = 6650 - index * 125;
    });
  }
  if (shot === "item") {
    state.shotSpeed = 148;
    state.time = 96.2;
    player.speed = 503;
    player.progress = 8100;
    state.position = 2;
    state.item = { name: "GOLDEN HOUR", icon: "☀", color: "#ffe64f" };
    state.boost = 1.5;
    state.itemFlash = 1;
  }
  if (shot === "finish") {
    state.shotSpeed = 0;
    state.time = 161.3;
    state.bestLap = 51.8;
    player.progress = 18000;
    state.position = 1;
    state.confetti = Array.from({ length: 100 }, () => ({
      x: random() * 1280,
      y: random() * 720,
      r: random() * 6,
      color: ["#ffdf4e", "#ff4a72", "#62f4e3", "#b86bff"][Math.floor(random() * 4)],
    }));
  }
}
prepareShot();

window.__raceDebug = () => ({ mode, active, speed: player.speed, position: state.position, time: state.time });
const keys = {};

function startRace() {
  active = true;
  mode = "race";
  state.mode = mode;
  startAudio();
  beep(520);
}

function handleKeyDown(event) {
  keys[event.key.toLowerCase()] = true;
  if (event.key === "Enter") {
    if (mode === "finish") location.href = location.pathname;
    else startRace();
  }
  if (event.key.toLowerCase() === "e" || event.key === "Control") useItem(state);
}

function handlePointerDown(event) {
  mouse = event.offsetX < 640 ? -1 : 1;
  if (!active) startRace();
  else if (event.button === 0) useItem(state);
}

window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", (event) => { keys[event.key.toLowerCase()] = false; });
canvas.addEventListener("pointerdown", handlePointerDown);
canvas.addEventListener("pointerup", () => { mouse = 0; });
canvas.addEventListener("pointermove", (event) => { mouse = (event.offsetX / 1280 - 0.5) * 2; });

function updateRace(delta) {
  state.t += delta;
  state.itemFlash = Math.max(0, state.itemFlash - delta);
  state.boost = Math.max(0, state.boost - delta);
  state.invincible = Math.max(0, state.invincible - delta);
  if (!active) {
    countdown -= delta;
    if (countdown <= 0) startRace();
    return;
  }
  if (mode === "finish") return;
  const accelerating = keys.arrowup || keys.w ? 1 : 0;
  const braking = keys.arrowdown || keys.s ? 1 : 0;
  player.speed = Math.max(0, Math.min(360, player.speed + (accelerating * 190 - braking * 260 - 28) * delta));
  steer = keys.arrowleft || keys.a ? -1 : keys.arrowright || keys.d ? 1 : mouse;
  const drifting = keys.shift || keys[" "];
  player.lateral += steer * delta * (drifting ? 1.4 : 1);
  player.lateral = Math.max(-1.5, Math.min(1.5, player.lateral));
  drift = Boolean(drifting) && Math.abs(steer) > 0.1;
  if (drift) {
    player.speed += 55 * delta;
    if (random() < 0.3) state.confetti.push({ x: 640 + steer * 70, y: 635, r: 0, color: "#ddd" });
  }
  if (Math.abs(player.lateral) > 0.95) player.speed *= 0.985;
  player.progress += player.speed * delta * (state.boost ? 1.8 : 1);
  if (player.progress % 850 < player.speed * delta) pickup(state);
  if (player.progress >= 18000) {
    player.progress = 18000;
    mode = "finish";
    state.mode = mode;
    beep(850);
  }
  updateRivals(racers, delta, player);
  state.position = 1 + racers.slice(1).filter((racer) => racer.progress > player.progress).length;
  state.time += delta;
  state.steer = steer;
  state.drift = drift;
  engine(player.speed);
  for (const piece of state.confetti) { piece.y += 100 * delta; piece.r += delta; }
  if (state.confetti.length > 130) state.confetti.splice(0, 30);
}

let previousFrame = performance.now();
function renderFrame(now) {
  const delta = Math.min(0.04, (now - previousFrame) / 1000);
  previousFrame = now;
  if (!shot) {
    if (active) updateRace(delta);
    else state.t += delta;
  } else {
    state.t += delta;
    if (shot === "finish") {
      for (const piece of state.confetti) piece.y = (piece.y + 40 * delta) % 720;
    }
  }
  state.mode = mode;
  drawScene(context, state);
  if (!active && !shot) {
    context.fillStyle = "white";
    context.textAlign = "center";
    context.font = "1000 90px system-ui";
    context.fillText(countdown > 0 ? Math.ceil(countdown) : "GO!", 640, 390);
    context.textAlign = "left";
  }
  requestAnimationFrame(renderFrame);
}
requestAnimationFrame(renderFrame);
