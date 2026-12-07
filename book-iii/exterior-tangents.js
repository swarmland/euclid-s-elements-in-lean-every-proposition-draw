import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [r, distance] = values();
  const o = [0, 0], p = [distance, 0], m = [distance / 2, 0];
  const x = r * r / distance;
  const y = Math.sqrt(r * r - x * x);
  const a = [x, -y], b = [x, y];
  const tangentLength = Math.sqrt(distance * distance - r * r);

  clear("-68 -75 216 150");
  circle(m, distance / 2);
  circle(o, r);
  line(o, p, "#a55429", 1.5);
  line(o, a, "#a55429", 1.4);
  line(o, b, "#a55429", 1.4);
  line(p, a, "#24586b", 2);
  line(p, b, "#24586b", 2);
  point("O", o, [-6, 12]);
  point("P", p, [5, 8]);
  point("M", m, [-4, -7]);
  point("A", a, [-6, -8]);
  point("B", b, [-6, 13]);
  report("OA = OB = " + r + " · PA = PB = " + tangentLength.toFixed(1));
}

sliders([["Circle radius", 36, 55, 48], ["Exterior distance from O", 78, 133, 102]], draw);
