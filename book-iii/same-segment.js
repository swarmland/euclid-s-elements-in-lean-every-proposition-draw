import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const placement = document.querySelector("#placement");

function draw() {
  const [pAngle, qPosition] = values();
  const r = 54, edgeAngle = 56;
  const opposite = placement.value === "opposite";
  const at = angle => {
    const theta = angle * Math.PI / 180;
    return [r * Math.cos(theta), r * Math.sin(theta)];
  };
  const o = [0, 0], a = at(-edgeAngle), b = at(edgeAngle);
  const p = at(pAngle);
  const q = at(opposite ? -32 + qPosition * 64 / 100 : 182 + qPosition * 58 / 100);

  clear("-73 -74 146 148");
  circle(o, r);
  line(a, b, "#a55429", 2);
  line(p, a, "#24586b", 1.5);
  line(p, b, "#24586b", 1.5);
  line(q, a, "#675893", 1.5);
  line(q, b, "#675893", 1.5);
  point("O", o, [-5, 12]);
  point("A", a, [5, -5]);
  point("B", b, [5, 11]);
  point("P", p, [-6, 13]);
  point("Q", q, [opposite ? 5 : -10, opposite ? 3 : -5]);
  report(opposite ? "APB " + edgeAngle + "° · AQB " + (180 - edgeAngle) + "° · Sum 180°" :
    "APB = AQB = " + edgeAngle + "°");
}

placement.addEventListener("change", draw);
sliders([["Vertex P", 106, 166, 125], ["Vertex Q", 0, 100, 58]], draw);
