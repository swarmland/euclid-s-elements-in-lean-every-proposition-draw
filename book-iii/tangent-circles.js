import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const contact = document.querySelector("#contact");

function draw() {
  const [r,s] = values();
  const internal = contact.value === "internal";
  const distance = internal ? r-s : r+s;
  const a = [0,0], b = [distance,0], p = [r,0];

  clear("-72 -72 216 144");
  circle(a,r);
  circle(b,s);
  line(a,b,"#a55429",1.5);
  point("A",a);
  point("B",b);
  point("P",p,[4,12]);
  report("Center separation AB = "+r+(internal?" − ":" + ")+s+" = "+distance);
}

contact.addEventListener("change",draw);
sliders([["Radius at A",40,58,52],["Radius at B",15,35,26]],draw);
