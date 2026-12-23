/**
 * main: Race state, controls, input and animation loop.
 */
import { makeRacers, updateRivals } from "./karts.js";
import { pickup, useItem } from "./items.js";
import { drawScene } from "./render.js";
import { startAudio, engine, beep } from "./audio.js";
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d"),
  query = new URLSearchParams(location.search),
  shot = query.get("shot");
let seed = +(query.get("seed") || 1);
function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}
const racers = makeRacers(),
  player = racers[0];
let mode = shot || "start",
  active = !!shot && shot !== "start",
  time = 0,
  countdown = 3,
  steer = 0,
  drift = false,
  mouse = 0;
const s = {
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
if (shot === "race") {
  s.shotSpeed = 132;
  s.time = 84.6;
  player.speed = 448;
  player.progress = 7200;
  s.position = 3;
  racers.slice(1).forEach((r, i) => (r.progress = 6650 - i * 125));
}
if (shot === "item") {
  s.shotSpeed = 148;
  s.time = 96.2;
  player.speed = 503;
  player.progress = 8100;
  s.position = 2;
  s.item = { name: "GOLDEN HOUR", icon: "☀", color: "#ffe64f" };
  s.boost = 1.5;
  s.itemFlash = 1;
}
if (shot === "finish") {
  s.shotSpeed = 0;
  s.time = 161.3;
  s.bestLap = 51.8;
  player.progress = 18000;
  s.position = 1;
  s.confetti = Array.from({ length: 100 }, () => ({
    x: random() * 1280,
    y: random() * 720,
    r: random() * 6,
    color: ["#ffdf4e", "#ff4a72", "#62f4e3", "#b86bff"][
      Math.floor(random() * 4)
    ],
  }));
}
window.__raceDebug = () => ({
  mode,
  active,
  speed: player.speed,
  position: s.position,
  time: s.time,
});
const keys = {};
onkeydown = (e) => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === "Enter") {
    if (mode === "finish") {
      location.href = location.pathname;
    } else start();
  }
  if (e.key.toLowerCase() === "e" || e.key === "Control") useItem(s);
};
onkeyup = (e) => (keys[e.key.toLowerCase()] = false);
canvas.onpointerdown = (e) => {
  mouse = e.offsetX < 640 ? -1 : 1;
  if (!active) start();
  else if (e.button === 0) useItem(s);
};
canvas.onpointerup = () => (mouse = 0);
canvas.onpointermove = (e) => {
  mouse = (e.offsetX / 1280 - 0.5) * 2;
};
function start() {
  active = true;
  mode = "race";
  s.mode = mode;
  startAudio();
  beep(520);
}
let last = performance.now(),
  lastLap = 0;
function update(dt) {
  s.t += dt;
  s.itemFlash = Math.max(0, s.itemFlash - dt);
  s.boost = Math.max(0, s.boost - dt);
  s.invincible = Math.max(0, s.invincible - dt);
  if (!active) {
    countdown -= dt;
    if (countdown <= 0) start();
    return;
  }
  if (mode === "finish") return;
  let a = keys.arrowup || keys.w ? 1 : 0,
    b = keys.arrowdown || keys.s ? 1 : 0;
  player.speed = Math.max(
    0,
    Math.min(360, player.speed + (a * 190 - b * 260 - 28) * dt),
  );
  steer = keys.arrowleft || keys.a ? -1 : keys.arrowright || keys.d ? 1 : mouse;
  player.lateral += steer * dt * (keys.shift || keys[" "] ? 1.4 : 1);
  player.lateral = Math.max(-1.5, Math.min(1.5, player.lateral));
  drift = !!(keys.shift || keys[" "]) && Math.abs(steer) > 0.1;
  if (drift) {
    player.speed += 55 * dt;
    if (random() < 0.3)
      s.confetti.push({ x: 640 + steer * 70, y: 635, r: 0, color: "#ddd" });
  }
  let off = Math.abs(player.lateral) > 0.95;
  player.speed *= off ? 0.985 : 1;
  player.progress += player.speed * dt * (s.boost ? 1.8 : 1);
  if (player.progress % 850 < player.speed * dt) pickup(s);
  if (player.progress >= 18000) {
    player.progress = 18000;
    mode = "finish";
    s.mode = mode;
    beep(850);
  }
  updateRivals(racers, dt, player);
  s.position =
    1 + racers.slice(1).filter((r) => r.progress > player.progress).length;
  s.time += dt;
  s.steer = steer;
  s.drift = drift;
  engine(player.speed);
  for (const p of s.confetti) {
    p.y += 100 * dt;
    p.r += dt;
  }
  if (s.confetti.length > 130) s.confetti.splice(0, 30);
}
function frame(now) {
  let dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  if (!shot) {
    if (active) update(dt);
    else {
      s.t += dt;
    }
  } else {
    s.t += dt;
    if (shot === "finish")
      for (const p of s.confetti) {
        p.y = (p.y + 40 * dt) % 720;
      }
  }
  s.mode = mode;
  drawScene(ctx, s);
  if (!active && !shot) {
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "1000 90px system-ui";
    ctx.fillText(countdown > 0 ? Math.ceil(countdown) : "GO!", 640, 390);
    ctx.textAlign = "left";
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
