/** Four collectible items, item activation, box art, and boost particles. */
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
      .filter((racer) => racer.id && racer.progress < state.player.progress)
      .sort((first, second) => second.progress - first.progress)[0];
    if (rival) rival.spin = 2;
  } else {
    state.boost = 4;
    state.invincible = 4;
  }
}

export function drawBoxes(context, time) {
  // Large question-mark crates have a warm pulse and orbiting sparkles.
  for (let index = 0; index < 5; index += 1) {
    const x = 410 + index * 112;
    const y = 460 + (index % 2) * 13;
    const pulse = 1 + Math.sin(time * 5 + index) * 0.08;
    context.save();
    context.translate(x + 25, y + 25);
    context.scale(pulse, pulse);
    context.shadowColor = "#ffe54a";
    context.shadowBlur = 32;
    context.fillStyle = "#ffca36";
    context.fillRect(-25, -25, 50, 50);
    context.shadowBlur = 0;
    context.strokeStyle = "#fff2a1";
    context.lineWidth = 4;
    context.strokeRect(-23, -23, 46, 46);
    context.fillStyle = "#8d3e9a";
    context.font = "1000 43px system-ui";
    context.textAlign = "center";
    context.fillText("?", 0, 16);
    context.restore();
    for (let sparkle = 0; sparkle < 4; sparkle += 1) {
      const angle = time * 2 + sparkle * Math.PI / 2;
      context.fillStyle = "#fff5a3";
      context.beginPath();
      context.arc(x + 25 + Math.cos(angle) * 39, y + 25 + Math.sin(angle) * 39, 3, 0, Math.PI * 2);
      context.fill();
    }
  }
}

export function drawItemEffects(context, state, time) {
  if (state.boost > 0) {
    for (let flame = 0; flame < 8; flame += 1) {
      context.fillStyle = flame % 2 ? "#ffea4f" : "#ff5a35";
      context.beginPath();
      context.moveTo(570 + flame * 20, 660);
      context.lineTo(580 + flame * 20, 660);
      context.lineTo(575 + flame * 20, 610 + Math.sin(time * 15 + flame) * 8);
      context.fill();
    }
  }
  if (state.itemFlash > 0) {
    context.fillStyle = `rgba(255,237,79,${state.itemFlash * 0.7})`;
    for (let sparkle = 0; sparkle < 12; sparkle += 1) {
      const angle = sparkle * Math.PI / 6;
      context.beginPath();
      context.arc(640 + Math.cos(angle) * 65, 570 + Math.sin(angle) * 65, 4, 0, Math.PI * 2);
      context.fill();
    }
  }
}
