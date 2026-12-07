import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [halfChord, degrees] = values();
  const angle = degrees * Math.PI / 180;
  const h = halfChord / Math.tan(angle / 2);
  const centerY = (halfChord * halfChord - h * h) / (2 * h);
  const radius = Math.hypot(halfChord, centerY);
  const a = [-halfChord, 0], b = [halfChord, 0], p = [0, -h], o = [0, centerY];
  const qAngle = 0.48 * Math.atan2(halfChord, centerY);
  const q = [radius * Math.sin(qAngle), centerY - radius * Math.cos(qAngle)];
  const side = radius + 15;

  clear(`${-side} ${centerY - side} ${2 * side} ${2 * side}`);
  circle(o, radius);
  line(a, b, "#5f5966", 1.8);
  line(a, p, "#24586b", 1.5);
  line(b, p, "#24586b", 1.5);
  line(a, q, "#a55429", 1.5);
  line(b, q, "#a55429", 1.5);
  point("A", a, [-12, 11]);
  point("B", b, [5, 11]);
  point("O", o, [-12, 12]);
  point("P", p, [-4, -7]);
  point("Q", q, [6, 3]);
  report("Target " + degrees + "° · Chord AB " + 2 * halfChord);
}

sliders([["Half-chord length", 19, 37, 29], ["Target angle", 32, 148, 90]], draw);
