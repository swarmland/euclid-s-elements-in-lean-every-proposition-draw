import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const radius = 60;

sliders([
  ["Chord direction", -170, 170, -55],
  ["Distance from center", 10, 47, 33],
  ["Position along AB", 0, 100, 50],
], () => {
  const [degrees, offset, position] = values();
  const angle = degrees * Math.PI / 180;
  const [nx, ny] = [Math.cos(angle), Math.sin(angle)];
  const [ux, uy] = [-ny, nx];
  const [mx, my] = [offset * nx, offset * ny];
  const half = Math.sqrt(radius * radius - offset * offset);
  const along = half * (position / 50 - 1);
  const a = [mx - half * ux, my - half * uy];
  const b = [mx + half * ux, my + half * uy];
  const p = [mx + along * ux, my + along * uy];
  const center = [0, 0];

  clear("-82 -82 164 164");
  circle(center, radius);
  line(a, b);
  line(center, p, "#a55429", 1.5);
  if (position === 50) {
    const corner = [mx + 7 * ux - 7 * nx, my + 7 * uy - 7 * ny];
    line([mx + 7 * ux, my + 7 * uy], corner, "#a55429", 1);
    line(corner, [mx - 7 * nx, my - 7 * ny], "#a55429", 1);
  }
  point("O", center);
  point("A", a);
  point("B", b);
  point("M", [mx,my]);
  point("P", p, [4, 12]);
  report(position === 50 ? "AP = PB · OP ⟂ AB" : "AP ≠ PB · OP is oblique to AB");
});
