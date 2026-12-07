import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";
import {segment} from "./circle-segment.js";

const svg = document.querySelector("#diagram");
const comparison = document.querySelector("#comparison");

function draw() {
  const [radius, edge] = values();
  const major = comparison.value === "major";
  const rightEdge = comparison.value === "different" ? edge * 0.63 : edge;
  const parts = [
    {center: [-55, 0], halfSweep: edge, labels: ["O", "A", "B", "P"], name: "first"},
    {center: [55, 0], halfSweep: rightEdge, labels: ["I", "C", "D", "Q"], name: "second"}
  ];
  clear("-113 -60 226 120");

  for (const {center, halfSweep, labels, name} of parts) {
    const onCircle = degrees => {
      const angle = degrees * Math.PI / 180;
      return [center[0] + radius * Math.cos(angle), center[1] + radius * Math.sin(angle)];
    };
    const a = onCircle(-halfSweep), b = onCircle(halfSweep), p = onCircle(major ? 0 : 180);
    circle(center, radius);
    segment(svg, major ? b : a, major ? a : b, radius, major, name, "#a55429");
    for (const q of [a, b]) {
      line(center, q, "#a55429", 1.3);
      line(p, q, "#24586b", 1.4);
    }
    point(labels[0], center, [-4, 12]);
    point(labels[1], a, [5, -5]);
    point(labels[2], b, [5, 11]);
    point(labels[3], p, major ? [5, 4] : [-11, 4]);
  }

  const sweep = half => major ? 360 - 2 * half : 2 * half;
  const describe = half => sweep(half).toFixed(1) + "° / " +
    (sweep(half) / 2).toFixed(1) + "° / " + (radius * sweep(half) * Math.PI / 180).toFixed(1);
  report("Central angle / inscribed angle / arc length · Left " + describe(edge) +
    " · Right " + describe(rightEdge));
}

comparison.addEventListener("change", draw);
sliders([["Common circle radius", 26, 40, 34], ["Chord end position", 34, 75, 55]], draw);
