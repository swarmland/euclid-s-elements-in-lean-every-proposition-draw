import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [r, degrees] = values();
  const theta = degrees * Math.PI / 180;
  const o = [0, 0];
  const axial = t => [t * Math.cos(theta), t * Math.sin(theta)];
  const p = axial(r);
  const tangent = t => [p[0] - t * Math.sin(theta), p[1] + t * Math.cos(theta)];
  const a = tangent(-46), b = tangent(46);
  const c = axial(-r - 12), d = axial(r + 17);

  clear("-89 -89 178 178");
  circle(o, r);
  line(a, b, "#24586b", 1.7);
  line(c, d, "#a55429", 1.7);
  point("A", a, [-3, -6]);
  point("B", b, [3, 9]);
  point("C", c, [-11, 10]);
  point("D", d, [4, -5]);
  point("O", o, [-11, 12]);
  point("P", p, [5, 11]);
  report("CD meets AB at 90° · OP = " + r);
}

sliders([["Circle radius", 38, 55, 48], ["Contact direction", -155, 155, -36]], draw);
