import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [x, height] = values();
  const halfChord = 43;
  const a = [-halfChord, 0], b = [halfChord, 0], p = [x, -height];
  const m = [0, 0], n = [(a[0] + p[0]) / 2, p[1] / 2];
  const o = [0, (halfChord * halfChord - x * x - height * height) / (2 * height)];
  const radius = Math.hypot(halfChord, o[1]);
  const direction = [height, x + halfChord];
  const scale = 45 / Math.hypot(...direction);
  const along = t => [n[0] + direction[0] * t * scale, n[1] + direction[1] * t * scale];

  clear("-80 -83 160 165");
  circle(o, radius);
  line(a, b, "#5f5966", 1.5);
  line(a, p, "#5f5966", 1.5);
  line([0, -69], [0, 68], "#a55429", 1.6);
  line(along(-1), along(1.35), "#24586b", 1.6);
  point("A", a, [-13, 3]);
  point("B", b, [6, 3]);
  point("P", p, [5, -6]);
  point("M", m, [5, -6]);
  point("N", n, [-13, 5]);
  point("O", o, [5, 12]);
  report("Reconstructed radius " + radius.toFixed(1));
}

sliders([["Horizontal position of P", -19, 19, 9],
  ["Height of P above the chord", 30, 61, 48]], draw);
