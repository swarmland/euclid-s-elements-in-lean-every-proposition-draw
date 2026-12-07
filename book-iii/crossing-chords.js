import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const radius = 60;

function chordThrough(offset, degrees) {
  const angle = degrees * Math.PI / 180;
  const [x, y] = [Math.cos(angle), Math.sin(angle)];
  const projection = offset * x;
  const halfLength = Math.sqrt(radius ** 2 - offset ** 2 + projection ** 2);
  const endpoint = t => [offset + t * x, t * y];
  return [endpoint(-projection - halfLength), endpoint(-projection + halfLength)];
}

sliders([
  ["Distance OP", 12, 42, 28],
  ["Direction of AB", -85, -20, -53],
  ["Direction of CD", 35, 90, 62],
], () => {
  const [offset, first, second] = values();
  const center = [0, 0], meetingPoint = [offset, 0];
  const [a,b] = chordThrough(offset, first), [c,d] = chordThrough(offset, second);

  clear("-82 -82 164 164");
  circle(center, radius);
  line(a,b);
  line(c,d,"#a55429");
  point("O", center);
  point("P", meetingPoint);
  point("A", a);
  point("B", b);
  point("C", c);
  point("D", d);
  const distance = ([x,y]) => Math.hypot(x-offset,y).toFixed(2);
  report("AP ≈ "+distance(a)+" · PB ≈ "+distance(b)+" · CP ≈ "+distance(c)+" · PD ≈ "+distance(d));
});
