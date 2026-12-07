import {circle, clear, line, point, region, report, sliders, values} from "../book-i/drawing.js";
import {circumcenterFromHorizontalBase} from "./circumcenter-geometry.js";

function redraw() {
  const [apexX, height] = values();
  const vertices = [[86, 147], [214, 147], [apexX, 147 - height]];
  const [a, b, c] = vertices;
  const center = circumcenterFromHorizontalBase(a, b, c);
  const radius = Math.hypot(center[0] - a[0], center[1] - a[1]);
  const top = center[1] - radius - 16;
  const bottom = center[1] + radius + 16;

  clear(`0 ${top} 300 ${bottom - top}`);
  region(vertices);
  circle(center, radius);
  const baseMidpoint = [(a[0] + b[0]) / 2, a[1]];
  const sideMidpoint = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
  line(baseMidpoint, center, "#80a99a");
  line(sideMidpoint, center, "#80a99a");
  vertices.forEach((p, i) => point("ABC"[i], p));
  point("O", center, [4, 12]);
  report(`OA = OB = OC = ${radius.toFixed(2)}`);
}

sliders([["Apex position", 91, 209, 150], ["Apex height", 42, 140, 109]], redraw);
