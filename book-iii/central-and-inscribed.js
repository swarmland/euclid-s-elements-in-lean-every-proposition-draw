import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const selectedArc = document.querySelector("#arc-type");
const svg = document.querySelector("#diagram");

function draw() {
  const [edge, vertexOffset] = values();
  const radius = 56;
  const major = selectedArc.value === "major";
  const radians = degrees => degrees * Math.PI / 180;
  const at = degrees => [radius * Math.cos(radians(degrees)), radius * Math.sin(radians(degrees))];
  const a = at(-edge), b = at(edge), o = [0, 0];
  const p = at(major ? vertexOffset * edge / 100 : 180 + vertexOffset * (180 - edge) / 100);
  const sweep = major ? 360 - 2 * edge : 2 * edge;

  clear("-76 -76 152 152");
  circle(o, radius);
  const arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
  arc.setAttribute("id", "intercepted-arc");
  arc.setAttribute("d", `M ${a.join(" ")} A ${radius} ${radius} 0 ${major ? "1 0" : "0 1"} ${b.join(" ")}`);
  arc.setAttribute("fill", "none");
  arc.setAttribute("stroke", "#a55429");
  arc.setAttribute("stroke-width", "3");
  svg.append(arc);
  line(o, a, "#a55429", 1.6);
  line(o, b, "#a55429", 1.6);
  line(p, a, "#24586b", 1.6);
  line(p, b, "#24586b", 1.6);
  point("O", o, [-11, 12]);
  point("P", p, major ? [5, 4] : [-12, 4]);
  point("A", a, [6, -5]);
  point("B", b, [6, 9]);
  report("Central sweep " + sweep + "° · Angle APB " + sweep / 2 + "°");
}

selectedArc.addEventListener("change", draw);
sliders([["Chord end position", 34, 88, 61], ["Move P within its arc", -72, 72, -22]], draw);
