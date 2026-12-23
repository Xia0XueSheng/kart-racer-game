/**
 * items: Item pickup effects, item use, and glowing track boxes.
 */
export const ITEMS = [
  { name: "SUN PEPPER", icon: "🌶", color: "#ffb52d" },
  { name: "COCONUT PEEL", icon: "🥥", color: "#dbb87a" },
  { name: "SEAGULL SHELL", icon: "🐚", color: "#7bf4ff" },
  { name: "GOLDEN HOUR", icon: "☀", color: "#ffe64f" },
];
export function pickup(state) {
  state.item = ITEMS[Math.floor(state.rng() * ITEMS.length)];
  state.itemFlash = 1;
}
export function useItem(state) {
  if (!state.item) return;
  const item = state.item;
  state.item = null;
  if (item === ITEMS[0]) state.boost = 2.2;
  else if (item === ITEMS[1]) state.peel = 1;
  else if (item === ITEMS[2]) {
    const rival = state.racers
      .filter((r) => r.id && r.progress < state.player.progress)
      .sort((a, b) => b.progress - a.progress)[0];
    if (rival) rival.spin = 2;
  } else {
    state.boost = 4;
    state.invincible = 4;
  }
}
export function drawBoxes(c, t) {
  // Five bold question-mark crates arranged across the track.
  for (let i = 0; i < 5; i++) {
    const x = 410 + i * 112,
      y = 460 + (i % 2) * 13,
      pulse = 1 + Math.sin(t * 5 + i) * 0.08;
    c.save();
    c.translate(x + 25, y + 25);
    c.scale(pulse, pulse);
    c.shadowColor = "#ffe54a";
    c.shadowBlur = 32;
    c.fillStyle = "#ffca36";
    c.fillRect(-25, -25, 50, 50);
    c.shadowBlur = 0;
    c.strokeStyle = "#fff2a1";
    c.lineWidth = 4;
    c.strokeRect(-23, -23, 46, 46);
    c.fillStyle = "#8d3e9a";
    c.font = "1000 43px system-ui";
    c.textAlign = "center";
    c.fillText("?", 0, 16);
    c.restore();
    for (let k = 0; k < 4; k++) {
      let a = t * 2 + (k * Math.PI) / 2;
      c.fillStyle = "#fff5a3";
      c.beginPath();
      c.arc(x + 25 + Math.cos(a) * 39, y + 25 + Math.sin(a) * 39, 3, 0, 7);
      c.fill();
    }
  }
}
export function drawItemEffects(c, state, t) {
  if (state.boost > 0) {
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? "#ffea4f" : "#ff5a35";
      c.beginPath();
      c.moveTo(570 + i * 20, 660);
      c.lineTo(580 + i * 20, 660);
      c.lineTo(575 + i * 20, 610 + Math.sin(t * 15 + i) * 8);
      c.fill();
    }
  }
  if (state.itemFlash > 0) {
    c.fillStyle = `rgba(255,237,79,${state.itemFlash * 0.7})`;
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI) / 6;
      c.beginPath();
      c.arc(640 + Math.cos(a) * 65, 570 + Math.sin(a) * 65, 4, 0, 7);
      c.fill();
    }
  }
}
