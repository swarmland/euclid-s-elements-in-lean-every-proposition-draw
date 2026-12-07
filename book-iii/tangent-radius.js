import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [r, tilt] = values();
  const theta = tilt * Math.PI / 180;
  const o = [0, 0], p = [r, 0];
  const onLine = t => [r - t * Math.sin(theta), t * Math.cos(theta)];
  const a = onLine(-68), b = onLine(68);

  clear("-76 -83 180 166");
  circle(o, r);
  line(o, p, "#a55429", 2);
  line(a, b, "#24586b", 1.8);
  point("O", o, [-8, 12]);
  point("P", p, [4, 12]);
  point("A", a, [-2, -5]);
  point("B", b, [3, 8]);
  if (tilt === 0) {
    report("One contact · Radius and line meet at 90°");
  } else {
    const q = onLine(2 * r * Math.sin(theta));
    point("Q", q, [-11, tilt > 0 ? 11 : -6]);
    report("Two contacts · Tilt " + tilt + "°");
  }
}

sliders([["Circle radius", 37, 55, 48], ["Tilt from the tangent", -36, 36, 0]], draw);
