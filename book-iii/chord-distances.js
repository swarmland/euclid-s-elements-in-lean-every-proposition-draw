import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const drawDiameter = document.querySelector("#diagram").dataset.diameter === "true";
const radius = 56;

function draw() {
  const [distanceM, distanceN] = values();
  const leftOffset = Math.sqrt(radius * radius - distanceM * distanceM);
  const rightOffset = Math.sqrt(radius * radius - distanceN * distanceN);
  const o = [0, 0], m = [0, -distanceM], n = [0, distanceN];
  const a = [-leftOffset, m[1]], b = [leftOffset, m[1]];
  const c = [-rightOffset, n[1]], d = [rightOffset, n[1]];

  clear("-75 -75 150 150");
  circle(o, radius);
  if (drawDiameter) {
    const e = [-radius, 0], f = [radius, 0];
    line(e, f, "#675893", 1.5);
    point("E", e, [-12, 4]);
    point("F", f, [5, 4]);
  }
  line(a, b, "#a55429", 2);
  line(c, d, "#24586b", 2);
  line(m, n, "#6a6470", 1.4);
  point("A", a, [-11, -4]);
  point("B", b, [5, -4]);
  point("C", c, [-11, 11]);
  point("D", d, [5, 11]);
  point("O", o, [5, 12]);
  point("M", m, [5, -5]);
  point("N", n, [5, 11]);
  const measures = "OM " + distanceM + " · ON " + distanceN +
    " · AB " + (2 * leftOffset).toFixed(1) + " · CD " + (2 * rightOffset).toFixed(1);
  report(drawDiameter ? "EF " + (2 * radius) + " · " + measures : measures);
}

sliders([["Distance OM", 10, 45, 25], ["Distance ON", 10, 45, drawDiameter ? 36 : 25]], draw);
