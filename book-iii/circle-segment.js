import {line, point} from "../book-i/drawing.js";

export function segment(svg, start, end, radius, major, name, color) {
  const arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
  arc.setAttribute("id", "arc-" + name);
  arc.setAttribute("d", `M ${start.join(" ")} A ${radius} ${radius} 0 ${major ? 1 : 0} 1 ${end.join(" ")}`);
  arc.setAttribute("fill", "none");
  arc.setAttribute("stroke", color);
  arc.setAttribute("stroke-width", "2");
  svg.append(arc);
}

export function drawChord(a, b, nameA, nameB) {
  line(a, b, "#5f5966", 1.4);
  point(nameA, a, [-10, -5]);
  point(nameB, b, [-10, 11]);
}
