import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [r, angle] = values();
  const theta = angle * Math.PI / 180;
  const o = [0, 0], p = [r, 0], t = [r, -58];
  const step = 2 * r * Math.sin(theta);
  const inward = length => [r - length * Math.sin(theta), -length * Math.cos(theta)];
  const q = inward(step), m = inward(step / 2);

  clear("-73 -81 146 154");
  circle(o, r);
  line([-r, 0], p, "#a55429", 1.5);
  line([r, 55], t, "#24586b", 1.7);
  line(p, q, "#675893", 1.7);
  line(q, inward(step + 13), "#675893", 1);
  point("O", o, [-9, 13]);
  point("P", p, [5, 11]);
  point("T", t, [5, 0]);
  point("Q", q, [-12, -7]);
  point("M", m, [-16, 2]);
  report("Turn from tangent " + angle + "° · Angle to PO " + (90 - angle) +
    "° · Inside segment PQ " + step.toFixed(1));
}

sliders([["Circle radius", 37, 55, 49], ["Angle inward from tangent", 5, 49, 29]], draw);
