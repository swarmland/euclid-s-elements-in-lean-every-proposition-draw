import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

sliders([
  ["Radius at A", 42, 55, 49],
  ["Radius at B", 30, 54, 40],
  ["Distance AB", 28, 67, 53],
], () => {
  const [r, s, distance] = values();
  const x = (r ** 2 - s ** 2 + distance ** 2) / (2 * distance);
  const y = Math.sqrt(r ** 2 - x ** 2);
  const a = [0,0], b = [distance,0], p = [x,-y], q = [x,y];

  clear("-72 -72 211 144");
  circle(a,r);
  circle(b,s);
  line(a,b,"#a55429",1.5);
  point("A",a);
  point("B",b);
  point("P",p);
  point("Q",q,[4,12]);
  report("Center separation AB = " + distance);
});
