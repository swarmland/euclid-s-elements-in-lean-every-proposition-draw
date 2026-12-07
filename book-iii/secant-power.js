import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const candidate = document.querySelector("#candidate");

function draw() {
  const [distance, percent] = values();
  const r = 51;
  const o = [0, 0], p = [distance, 0];
  const angle = Math.asin(r / distance) * percent / 100;
  const projection = distance * Math.cos(angle);
  const delta = Math.sqrt(r * r - (distance * Math.sin(angle)) ** 2);
  const near = projection - delta, far = projection + delta;
  const onSecant = t => [distance - t * Math.cos(angle), -t * Math.sin(angle)];
  const a = onSecant(near), b = onSecant(far);
  const tangentX = r * r / distance;
  const tangent = candidate?.value !== "other";
  const t = tangent ? [tangentX, Math.sqrt(r * r - tangentX * tangentX)] : [r, 0];

  clear("-65 -69 205 138");
  circle(o, r);
  line(p, b, "#24586b", 1.7);
  line(o, t, "#a55429", 1.4);
  line(p, t, "#a55429", 1.7);
  point("O", o, [-9, 12]);
  point("P", p, [5, 3]);
  point("A", a, [6, -5]);
  point("B", b, [-8, -6]);
  point("T", t, [5, 11]);
  const square = (p[0] - t[0]) ** 2 + (p[1] - t[1]) ** 2;
  report("PA × PB = " + (near * far).toFixed(1) + " · PT² = " + square.toFixed(1));
}

candidate?.addEventListener("change", draw);
sliders([["Exterior point distance", 77, 126, 96], ["Secant angle toward tangency (%)", 16, 93, 51]], draw);
