import {angleDegrees, circle, clear, point, region, report, sliders, values} from "../book-i/drawing.js";

function redraw() {
  const [apexX, height, radius] = values();
  const a = [22, 164];
  const b = [118, 164];
  const c = [apexX, a[1] - height];
  const midX = (a[0] + b[0]) / 2;
  const halfBase = (b[0] - a[0]) / 2;
  const dy = (halfBase ** 2 - (apexX - midX) ** 2 - height ** 2) / (2 * height);
  const circumcenter = [midX, a[1] + dy];
  const scale = radius / Math.hypot(halfBase, dy);
  const center = [260, 106];
  const source = [a, b, c];
  const image = source.map(([x, y]) => [
    center[0] + scale * (x - circumcenter[0]),
    center[1] + scale * (y - circumcenter[1]),
  ]);

  clear("0 0 350 200");
  region(source);
  region(image);
  circle(center, radius);
  source.forEach((xy, i) => point("ABC"[i], xy));
  image.forEach((xy, i) => point("DEF"[i], xy));
  point("O", center);
  const angles = source.map((xy, i) => angleDegrees(source[(i + 1) % 3], xy, source[(i + 2) % 3]));
  report(angles.map((angle, i) => `∠${"ABC"[i]} = ∠${"DEF"[i]} = ${angle.toFixed(1)}°`).join(" · "));
}

sliders([["Apex position", 24, 116, 54], ["Apex height", 31, 118, 85],
  ["Circle radius", 38, 67, 60]], redraw);
