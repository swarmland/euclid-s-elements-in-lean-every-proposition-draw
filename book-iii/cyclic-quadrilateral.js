import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

function draw() {
  const [bAngle, cAngle, dAngle] = values();
  const r = 54, o = [0, 0];
  const at = degrees => {
    const radians = degrees * Math.PI / 180;
    return [r * Math.cos(radians), r * Math.sin(radians)];
  };
  const names = ["A", "B", "C", "D"];
  const vertices = [-145, bAngle, cAngle, dAngle].map(at);
  const angles = vertices.map((p, k) => {
    const q = vertices[(k + 3) % 4], s = vertices[(k + 1) % 4];
    const u = [q[0] - p[0], q[1] - p[1]], v = [s[0] - p[0], s[1] - p[1]];
    return Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]) * 180 / Math.PI;
  });

  clear("-72 -72 144 144");
  circle(o, r);
  vertices.forEach((p, k) => {
    line(p, vertices[(k + 1) % 4], "#24586b", 1.7);
    point(names[k], p, [p[0] < 0 ? -10 : 5, p[1] < 0 ? -5 : 10]);
  });
  const degree = k => angles[k].toFixed(1) + "°";
  report("A + C: " + degree(0) + " + " + degree(2) + " · B + D: " + degree(1) + " + " + degree(3));
}

sliders([["Vertex B", -75, -12, -39], ["Vertex C", 24, 73, 48],
  ["Vertex D", 101, 158, 133]], draw);
