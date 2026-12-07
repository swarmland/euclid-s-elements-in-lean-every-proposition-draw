import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [offset, degrees] = values();
  const r = 53, o = [0, 0], p = [offset, 0];
  const contactPair = angle => {
    const u = [Math.cos(angle), Math.sin(angle)];
    const along = offset * u[0];
    const root = Math.sqrt(along * along + r * r - offset * offset);
    return [-along - root, -along + root].map(t => [p[0] + t * u[0], p[1] + t * u[1]]);
  };
  const [a, b] = contactPair(0);
  const [c, d] = contactPair(degrees * Math.PI / 180);

  clear("-73 -72 146 144");
  circle(o, r);
  line(a, b, "#24586b", 1.9);
  line(c, d, "#a55429", 1.9);
  point("A", a, [-12, 4]);
  point("B", b, [5, 4]);
  point("C", c, [5, -6]);
  point("D", d, [5, 10]);
  point("O", o, [-12, 13]);
  point("P", p, [5, -7]);
  const length = q => Math.hypot(q[0] - p[0], q[1] - p[1]);
  report("PA × PB = PC × PD = " + (length(a) * length(b)).toFixed(1));
}

sliders([["Offset of the intersection", 8, 39, 23],
  ["Angle between the chords", 31, 149, 78]], draw);
