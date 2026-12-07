import {clear, point, report, sliders, values} from "../book-i/drawing.js";
import {drawChord, segment} from "./circle-segment.js";

const svg = document.querySelector("#diagram");
const placement = document.querySelector("#placement");

function draw() {
  const [height, center, rotation] = values();
  const radius = Math.hypot(center, height);
  const aligned = placement.value === "aligned";
  const at = (x, y, degrees = 0) => {
    const theta = degrees * Math.PI / 180;
    return ([a, b]) => [x + a * Math.cos(theta) - b * Math.sin(theta),
      y + a * Math.sin(theta) + b * Math.cos(theta)];
  };
  const first = at(-57, 0);
  const second = aligned ? first : at(47, 11, rotation);
  const parts = [[first, ["A", "B", "P", "O"], "first", "#a55429"],
    [second, ["C", "D", "Q", "I"], "second", "#24586b"]];

  clear("-85 -82 195 164");
  for (const [map, labels, name, color] of parts) {
    const [a, b, p, o] = [[0, -height], [0, height], [center + radius, 0], [center, 0]].map(map);
    segment(svg, a, b, radius, center > 0, name, color);
    drawChord(a, b, labels[0], labels[1]);
    point(labels[2], p, [5, name === "first" ? -5 : 10]);
    point(labels[3], o, [-10, name === "first" ? -6 : 12]);
  }
  const angle = (2 * Math.atan2(height, center + radius) * 180 / Math.PI).toFixed(1);
  report("AB = CD = " + (2 * height) + " · APB = CQD = " + angle + "°");
}

placement.addEventListener("change", draw);
sliders([["Half-chord length", 23, 37, 32], ["Circle center from chord", -15, 15, -8],
  ["Second segment rotation", -57, 57, 36]], draw);
