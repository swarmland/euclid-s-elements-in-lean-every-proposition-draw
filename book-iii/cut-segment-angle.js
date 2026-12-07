import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [r, degrees] = values();
  const o = [0, 0], p = [r, 0];
  const at = degrees => {
    const theta = degrees * Math.PI / 180;
    return [r * Math.cos(theta), r * Math.sin(theta)];
  };
  const a = at(180 - degrees), b = at(180 + degrees), q = at((180 - degrees) * 0.47);
  clear("-74 -73 148 146");
  circle(o, r);
  line(a, b, "#5f5966", 1.8);
  line(a, p, "#24586b", 1.5);
  line(b, p, "#24586b", 1.5);
  line(a, q, "#a55429", 1.5);
  line(b, q, "#a55429", 1.5);
  point("O", o, [-11, -6]);
  point("A", a, [-11, 10]);
  point("B", b, [-11, -5]);
  point("P", p, [5, 0]);
  point("Q", q, [5, 11]);
  report("Target " + degrees + "° · Circle radius " + r);
}

sliders([["Circle radius", 33, 54, 46], ["Target angle", 30, 149, 90]], draw);
