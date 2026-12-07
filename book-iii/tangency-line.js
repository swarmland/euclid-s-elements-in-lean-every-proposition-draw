import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const internal = document.querySelector("#diagram").dataset.contact === "internal";

function draw() {
  const [r, s, degrees] = values();
  const angle = degrees * Math.PI / 180;
  const direction = length => [length * Math.cos(angle), length * Math.sin(angle)];
  const o = [0, 0], i = direction(internal ? r - s : r + s), p = direction(r);

  clear(internal ? "-69 -69 138 138" : "-67 -96 187 192");
  circle(o, r);
  circle(i, s);
  line(o, internal ? i : p, "#a55429", 2);
  line(internal ? i : p, internal ? p : i, "#675893", 2);
  point("O", o, [-5, 14]);
  point("I", i, [-5, 14]);
  point("P", p, [5, -6]);
  report(internal ? "O → I → P.  OI + IP = OP = " + r :
    "O → P → I.  OP + PI = OI = " + (r + s));
}

sliders([["Radius at O", 39, 55, 48], ["Radius at I", 17, 29, 23],
  ["Direction of the center line", -42, 42, -16]], draw);
