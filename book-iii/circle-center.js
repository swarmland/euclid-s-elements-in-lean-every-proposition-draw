import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function perpendicularBisector([ax, ay], [bx, by]) {
  return {
    midpoint: [(ax + bx) / 2, (ay + by) / 2],
    direction: [ay - by, bx - ax],
  };
}

function cross([x, y], [u, v]) {
  return x * v - y * u;
}

function lineIntersection(first, second) {
  const [x, y] = first.midpoint;
  const [u, v] = first.direction;
  const delta = [second.midpoint[0] - x, second.midpoint[1] - y];
  const t = cross(delta, second.direction) / cross(first.direction, second.direction);
  return [x + t * u, y + t * v];
}

function drawBisector({midpoint: [x, y], direction: [u, v]}, radius, id, color) {
  const scale = 1.18 * radius / Math.hypot(u, v);
  line([x - scale * u, y - scale * v], [x + scale * u, y + scale * v], color, 1.5).id = id;
}

sliders([
  ["Circle position", -22, 22, 0],
  ["Radius", 40, 64, 55],
  ["Point B", -75, -15, -48],
  ["Point C", 48, 130, 88],
], () => {
  const [offset, radius, angleB, angleC] = values();
  const givenCenter = [offset, offset / 2];
  function sample(degrees) {
    const radians = degrees * Math.PI / 180;
    return [givenCenter[0] + radius * Math.cos(radians), givenCenter[1] + radius * Math.sin(radians)];
  }
  const a = sample(-145), b = sample(angleB), c = sample(angleC);
  const first = perpendicularBisector(a, b), second = perpendicularBisector(b, c);
  const center = lineIntersection(first, second);

  clear("-116 -110 232 220");
  circle(givenCenter, radius);
  line(a, b);
  line(b, c);
  drawBisector(first, radius, "bisector-ab", "#a55429");
  drawBisector(second, radius, "bisector-bc", "#a55429");
  point("A", a);
  point("B", b);
  point("C", c);
  point("M", first.midpoint);
  point("N", second.midpoint);
  point("O", center);
  report("Radius ≈ " + Math.hypot(a[0] - center[0], a[1] - center[1]).toFixed(2));
});
