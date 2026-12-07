import {angleDegrees, circle, clear, line, point, region, report, sliders, values} from "../book-i/drawing.js";

import {triangleIncenter, perpendicularFoot} from "./incenter-geometry.js";

function redraw() {
  const [apexX, height, radius] = values();
  const a = [22, 156], b = [118, 156], c = [apexX, 156 - height];
  const source = [a, b, c];
  const incenter = triangleIncenter(source);
  const inradius = a[1] - incenter[1];
  const scale = radius / inradius;
  const center = [248, 109];
  const image = source.map(([x, y]) => [
    center[0] + scale * (x - incenter[0]),
    center[1] + scale * (y - incenter[1]),
  ]);
  const contacts = image.map((p, i) => perpendicularFoot(center, p, image[(i + 1) % 3]));
  const top = Math.min(0, ...image.map(([, y]) => y - 18));

  clear(`0 ${top} 370 ${184 - top}`);
  region(source);
  region(image);
  circle(center, radius);
  contacts.forEach((p, i) => {
    line(center, p, "#80a99a");
    point("PQR"[i], p);
  });
  source.forEach((p, i) => point("ABC"[i], p));
  image.forEach((p, i) => point("DEF"[i], p));
  point("O", center);
  const angles = source.map((p, i) => angleDegrees(source[(i + 1) % 3], p, source[(i + 2) % 3]));
  report(angles.map((angle, i) => `∠${"ABC"[i]} = ∠${"DEF"[i]} = ${angle.toFixed(1)}°`).join(" · "));
}

sliders([["Apex position", 35, 105, 54], ["Apex height", 48, 112, 85],
  ["Circle radius", 26, 40, 34]], redraw);
