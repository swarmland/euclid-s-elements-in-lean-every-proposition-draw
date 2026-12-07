import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const classification = document.querySelector("#diagram").dataset.show === "classification";

function draw() {
  const [degrees] = values();
  const r = 51;
  const o = [0, 0], a = [r, 0], t = [r, 59], u = [r, -59];
  const at = degrees => {
    const angle = degrees * Math.PI / 180;
    return [r * Math.cos(angle), r * Math.sin(angle)];
  };
  const b = at(degrees), p = at((degrees + 360) / 2), q = at(degrees / 2);

  clear("-71 -74 150 148");
  circle(o, r);
  line(t, u, "#675893", 1.4);
  line(a, b, "#5f5966", 1.9);
  line(a, p, "#24586b", 1.5);
  line(b, p, "#24586b", 1.5);
  line(a, q, "#a55429", 1.5);
  line(b, q, "#a55429", 1.5);
  point("O", o, [-4, 11]);
  point("A", a, [6, 10]);
  point("B", b, [5, -5]);
  point("P", p, [p[0] < 0 ? -11 : 5, -6]);
  point("Q", q, [q[0] < 0 ? -11 : 5, 12]);
  point("T", t, [5, 8]);
  point("U", u, [5, -3]);
  const first = degrees / 2, second = 180 - first;
  report(classification ? "Segment APB: angle in it " + first + "° · Angle of it " + second + "°" :
    "TAB = APB = " + first + "° · UAB = AQB = " + second + "°");
}

sliders([["Central sweep from A to B", 58, 302, 180]], draw);
