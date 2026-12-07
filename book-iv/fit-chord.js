import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function redraw() {
  const [radius, percentage] = values();
  const half = radius * percentage / 100;
  const height = Math.sqrt(radius ** 2 - half ** 2);
  const center = [150, 105];
  const a = [center[0] - half, center[1] - height];
  const b = [center[0] + half, center[1] - height];
  const c = [center[0] - half, 198];
  const d = [center[0] + half, 198];

  clear("0 0 300 217");
  circle(center, radius);
  line(a, b);
  line(c, d);
  line(center, [center[0], a[1]], "#80a99a");
  point("O", center, [4, 12]);
  point("A", a, [-12, -4]);
  point("B", b);
  point("C", c, [-12, -4]);
  point("D", d);

  const length = (2 * half).toFixed(2);
  report(`AB = CD = ${length} · Diameter = ${2 * radius}${percentage === 100 ? " · AB is a diameter" : ""}`);
}

sliders([["Circle radius", 32, 72, 60], ["Segment length (% of diameter)", 10, 100, 65]], redraw);
