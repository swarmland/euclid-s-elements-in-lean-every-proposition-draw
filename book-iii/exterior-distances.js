import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [offset, angleFraction] = values();
  const radius = 54;
  const o = [0, 0], p = [offset, 0], n = [radius, 0], f = [-radius, 0];
  const angle = Math.asin(radius / offset) * angleFraction / 100;
  const projection = offset * Math.cos(angle);
  const discriminant = radius * radius - (offset * Math.sin(angle)) ** 2;
  const travelNear = projection - Math.sqrt(discriminant);
  const travelFar = projection + Math.sqrt(discriminant);
  const contact = (travel, side) => [
    offset - travel * Math.cos(angle), side * travel * Math.sin(angle)
  ];
  const a = contact(travelNear, -1), b = contact(travelFar, -1);
  const c = contact(travelNear, 1), d = contact(travelFar, 1);

  clear("-68 -68 200 136");
  circle(o, radius);
  line(f, p, "#a55429", 1.6);
  line(p, b, "#675893", 1.6);
  line(p, d, "#675893", 1.6);
  point("O", o, [-3, 13]);
  point("P", p, [6, 4]);
  point("N", n, [-4, 13]);
  point("F", f, [-10, 4]);
  point("A", a, [4, -4]);
  point("B", b, [-6, -7]);
  point("C", c, [4, 11]);
  point("D", d, [-6, 12]);
  report("PN " + (offset - radius).toFixed(1) + " < PA = PC " + travelNear.toFixed(1) +
    " < PB = PD " + travelFar.toFixed(1) + " < PF " + (offset + radius).toFixed(1));
}

sliders([["Outside distance from O", 78, 116, 96], ["Angle toward tangency (%)", 15, 96, 55]], draw);
