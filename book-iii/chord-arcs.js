import {clear, line, point, report, sliders, values} from "../book-i/drawing.js";
import {segment} from "./circle-segment.js";

const svg = document.querySelector("#diagram");
const comparison = document.querySelector("#comparison");

function draw() {
  const [r, edge] = values();
  const other = comparison.value === "different" ? edge * 0.61 : edge;
  clear("-112 -62 224 124");
  for (const [x, half, oLabel, aLabel, bLabel, key] of [
    [-53, edge, "O", "A", "B", "first"], [53, other, "I", "C", "D", "second"]
  ]) {
    const theta = half * Math.PI / 180;
    const o = [x, 0];
    const a = [x + r * Math.cos(theta), -r * Math.sin(theta)];
    const b = [a[0], -a[1]];
    segment(svg, a, b, r, false, key + "-minor", "#a55429");
    segment(svg, b, a, r, true, key + "-major", "#24586b");
    line(a, b, "#5f5966", 1.6);
    point(oLabel, o, [-4, 12]);
    point(aLabel, a, [5, -6]);
    point(bLabel, b, [5, 10]);
  }
  const metrics = half => {
    const theta = half * Math.PI / 180;
    return [2 * r * Math.sin(theta), 2 * r * theta, 2 * r * (Math.PI - theta)]
      .map(x => x.toFixed(1)).join(" / ");
  };
  report("Chord / minor arc / major arc · Left " + metrics(edge) + " · Right " + metrics(other));
}

comparison.addEventListener("change", draw);
sliders([["Common circle radius", 26, 39, 33], ["Chord position", 32, 78, 54]], draw);
