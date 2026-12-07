import {circle, clear, line, point, region, report, sliders, values} from "../book-i/drawing.js";
import {distance, triangleIncenter, perpendicularFoot} from "./incenter-geometry.js";

function redraw() {
  const [apexX, height] = values();
  const vertices = [[49, 177], [251, 177], [apexX, 177 - height]];
  const center = triangleIncenter(vertices);
  const contacts = vertices.map((p, i) =>
    perpendicularFoot(center, p, vertices[(i + 1) % 3]));
  const radius = distance(center, contacts[0]);

  clear("0 0 300 196");
  region(vertices);
  circle(center, radius);
  contacts.forEach((p, i) => {
    line(center, p, "#80a99a");
    point("PQR"[i], p);
  });
  vertices.forEach((p, i) => point("ABC"[i], p));
  point("O", center);
  report(`OP = OQ = OR = ${radius.toFixed(2)}`);
}

sliders([["Apex position", 65, 235, 128], ["Apex height", 55, 155, 126]], redraw);
