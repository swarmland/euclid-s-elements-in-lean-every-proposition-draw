import {clear, point, report, sliders, values} from "../book-i/drawing.js";
import {drawChord, segment} from "./circle-segment.js";

const svg = document.querySelector("#diagram");

function draw() {
  const [secondCenter] = values();
  const c = -12, h = 39;
  const a = [0, -h], b = [0, h];
  const radius = center => Math.hypot(center, h);
  const apex = center => [center + radius(center), 0];
  const p = apex(c), q = apex(secondCenter);
  const angle = center => (2 * Math.atan2(h, apex(center)[0]) * 180 / Math.PI).toFixed(1);

  clear("-45 -72 134 144");
  segment(svg, a, b, radius(c), c > 0, "first", "#a55429");
  segment(svg, a, b, radius(secondCenter), secondCenter > 0, "second", "#24586b");
  drawChord(a, b, "A", "B");
  point("O", [c, 0], [-10, 11]);
  point("I", [secondCenter, 0], [-9, -6]);
  point("P", p, [5, 10]);
  point("Q", q, [5, -5]);
  report("APB " + angle(c) + "° · AQB " + angle(secondCenter) + "°");
}

sliders([["Center of the second circle", -32, 30, -12]], draw);
