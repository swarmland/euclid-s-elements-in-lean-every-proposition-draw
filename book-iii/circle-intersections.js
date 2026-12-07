import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const configuration = document.querySelector("#configuration");

function draw() {
  const [r, s] = values();
  const crossing = configuration.value === "crossing";
  const touching = configuration.value === "touching";
  const separation = crossing ? (r + s) * 0.67 : (touching ? r + s : r + s + 18);
  const a = [0, 0], b = [separation, 0];

  clear("-67 -67 247 134");
  circle(a, r);
  circle(b, s);
  line(a, b, "#a55429", 1.5);
  point("A", a, [-1, 14]);
  point("B", b, [-1, 14]);
  if (crossing) {
    const x = (r * r - s * s + separation * separation) / (2 * separation);
    const y = Math.sqrt(r * r - x * x);
    point("X", [x, -y], [4, -5]);
    point("Y", [x, y], [4, 12]);
    report("2 common points");
  } else if (touching) {
    point("X", [r, 0], [0, -7]);
    report("1 common point");
  } else {
    report("0 common points");
  }
}

configuration.addEventListener("change", draw);
sliders([["Radius at A", 40, 52, 48], ["Radius at B", 23, 39, 31]], draw);
