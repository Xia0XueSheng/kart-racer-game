/**
 * hud: Race HUD, title screen, timing, minimap, and banners.
 */
export function drawHud(c, s) {
  c.fillStyle = "rgba(20,15,45,.9)";
  c.fillRect(24, 22, 340, 118);
  c.fillStyle = "#fff";
  c.font = "900 31px system-ui";
  c.fillText(
    `LAP  ${Math.min(3, Math.floor(s.player.progress / 6000) + 1)} / 3`,
    46,
    65,
  );
  c.fillStyle = "#ffe453";
  c.font = "1000 42px system-ui";
  c.fillText(
    `${s.position}${s.position === 1 ? "ST" : s.position === 2 ? "ND" : s.position === 3 ? "RD" : "TH"}  /  8`,
    44,
    117,
  );
  c.fillStyle = "rgba(20,15,45,.9)";
  c.fillRect(1030, 22, 226, 120);
  c.fillStyle = "#ffe453";
  c.font = "900 23px system-ui";
  c.fillText("SHORELINE GP", 1050, 55);
  c.fillStyle = "#fff";
  c.font = "900 34px system-ui";
  c.fillText(
    `${Math.round(s.shotSpeed ?? s.player.speed / 3.4)} km/h`,
    1050,
    100,
  );
  c.font = "bold 18px system-ui";
  c.fillText(formatTime(s.time), 1051, 128);
  c.fillStyle = "rgba(20,15,45,.92)";
  c.fillRect(24, 626, 300, 70);
  c.font = "bold 23px system-ui";
  c.fillStyle = s.item?.color || "#fff";
  c.fillText(
    s.item ? `${s.item.icon}  ${s.item.name}` : "ITEM  ·  EMPTY",
    42,
    670,
  );
  // minimap route and racer dots
  c.fillStyle = "rgba(20,15,45,.88)";
  c.fillRect(935, 574, 320, 126);
  c.strokeStyle = "#ffe09a";
  c.lineWidth = 3;
  c.beginPath();
  for (let i = 0; i <= 60; i++) {
    let a = (i / 60) * Math.PI * 2,
      x = 1095 + Math.cos(a) * 95 + Math.sin(a * 3) * 15,
      y = 637 + Math.sin(a) * 43;
    if (!i) c.moveTo(x, y);
    else c.lineTo(x, y);
  }
  c.closePath();
  c.stroke();
  for (const r of s.racers) {
    let a = (r.progress / 6000) * Math.PI * 2,
      x = 1095 + Math.cos(a) * 95 + Math.sin(a * 3) * 15,
      y = 637 + Math.sin(a) * 43;
    c.fillStyle = r.color;
    c.beginPath();
    c.arc(x, y, 5, 0, 7);
    c.fill();
  }
}
export function formatTime(n) {
  let m = Math.floor(n / 60),
    sec = (n % 60).toFixed(1).padStart(4, "0");
  return `${m}:${sec}`;
}
export function drawTitle(c) {
  c.fillStyle = "rgba(29,17,58,.91)";
  c.fillRect(165, 48, 950, 190);
  c.textAlign = "center";
  c.font = "1000 56px system-ui";
  c.fillStyle = "#ffe45e";
  c.fillText("SUNSET SHORELINE", 640, 111);
  c.fillStyle = "white";
  c.font = "900 43px system-ui";
  c.fillText("GRAND PRIX", 640, 157);
  c.font = "bold 21px system-ui";
  c.fillText("CLICK / ENTER TO START   •   WASD OR ARROWS TO DRIVE", 640, 198);
  c.fillText("SHIFT / SPACE DRIFT  •  E / CTRL USE ITEM", 640, 226);
  c.textAlign = "left";
}
export function drawBanner(c, text, color = "#ffe45e") {
  c.fillStyle = "rgba(23,15,50,.9)";
  c.fillRect(350, 245, 580, 105);
  c.textAlign = "center";
  c.fillStyle = color;
  c.font = "1000 52px system-ui";
  c.fillText(text, 640, 315);
  c.textAlign = "left";
}
