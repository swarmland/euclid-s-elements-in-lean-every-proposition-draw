import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const radius = 60;

function boundaryPoint(degrees) {
  const angle = degrees * Math.PI / 180;
  return [radius * Math.cos(angle), radius * Math.sin(angle)];
}

sliders([
  ["Chord direction", -170, 170, -70],
  ["Half angle at O", 20, 85, 56],
  ["Position along AB", 0, 100, 40],
], () => {
  const [direction, halfAngle, position] = values();
  const a = boundaryPoint(direction - halfAngle);
  const b = boundaryPoint(direction + halfAngle);
  const t = position / 100;
  const p = [(1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]];
  const center = [0, 0];

  clear("-82 -82 164 164");
  circle(center, radius);
  line(a, b);
  line(center, p, "#a55429", 1.5);
  point("O", center);
  point("A", a);
  point("B", b);
  point("P", p, [4, 12]);
  report(t === 0 || t === 1
    ? "OP = radius"
    : "OP < radius (" + Math.hypot(...p).toFixed(2) + " < " + radius + ")");
});
