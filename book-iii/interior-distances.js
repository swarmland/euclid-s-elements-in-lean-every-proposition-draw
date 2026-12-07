import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [offset, angle] = values();
  const r = 58;
  const theta = angle * Math.PI / 180;
  const o = [0, 0], p = [offset, 0], n = [r, 0], f = [-r, 0];
  const x = [r * Math.cos(theta), -r * Math.sin(theta)];
  const y = [x[0], -x[1]];
  const distance = q => Math.hypot(q[0] - p[0], q[1] - p[1]).toFixed(1);

  clear("-79 -76 158 152");
  circle(o, r);
  line(f, p, "#a55429", 2);
  line(p, n, "#24586b", 2);
  line(p, x, "#675893", 1.6);
  line(p, y, "#675893", 1.6);
  point("O", o, [-2, 13]);
  point("P", p, [-2, -7]);
  point("N", n, [6, 4]);
  point("F", f, [-12, 4]);
  point("X", x, [5, -5]);
  point("Y", y, [5, 10]);
  report("PN " + distance(n) + " < PX = PY " + distance(x) + " < PF " + distance(f));
}

sliders([["Interior offset", 8, 47, 25], ["Angle from the near endpoint", 15, 165, 64]], draw);
