import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";
import {segment} from "./circle-segment.js";

const svg = document.querySelector("#diagram");
const selection = document.querySelector("#arc-choice");

function draw() {
  const [r, edge] = values();
  const major = selection.value === "major";
  const start = major ? edge : -edge;
  const finish = major ? 360 - edge : edge;
  const o = [0, 0];
  const at = degrees => {
    const angle = degrees * Math.PI / 180;
    return [r * Math.cos(angle), r * Math.sin(angle)];
  };
  const a = at(start), b = at(finish), m = at((start + finish) / 2);

  clear("-75 -74 150 148");
  circle(o, r);
  segment(svg, a, m, r, false, "first", "#a55429");
  segment(svg, m, b, r, false, "second", "#24586b");
  line(o, a, "#5f5966", 1.4);
  line(o, b, "#5f5966", 1.4);
  line(o, m, "#675893", 1.8);
  point("O", o, [-4, 12]);
  point("A", a, [5, major ? 10 : -5]);
  point("B", b, [5, major ? -5 : 10]);
  point("M", m, [major ? -12 : 5, 5]);
  const degrees = (finish - start) / 2;
  report("Arc AM = MB · " + degrees + "° each · Length " + (r * degrees * Math.PI / 180).toFixed(1));
}

selection.addEventListener("change", draw);
sliders([["Circle radius", 35, 55, 47], ["Chord end position", 26, 84, 57]], draw);
