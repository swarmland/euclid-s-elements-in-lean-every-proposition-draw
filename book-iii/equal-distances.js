import {circle, clear, line, point, report, sliders, values} from "../book-i/drawing.js";

const radius = 57;
const center = [0, 0];
const contacts = [["A", -155], ["B", -38], ["C", 81]].map(([name, degrees]) => {
  const angle = degrees * Math.PI / 180;
  return [name, [radius * Math.cos(angle), radius * Math.sin(angle)]];
});

function draw() {
  const p = values();
  clear("-76 -74 152 148");
  circle(center, radius);
  for (const [name, contact] of contacts) {
    line(p, contact, "#675893", 1.5);
    point(name, contact, [5, -6]);
  }
  point("O", center, [-12, 12]);
  point("P", p, [5, -6]);
  report(contacts.map(([name, contact]) =>
    "P" + name + " " + Math.hypot(contact[0] - p[0], contact[1] - p[1]).toFixed(1)
  ).join(" · "));
}

sliders([["Horizontal position", -37, 37, 0], ["Vertical position", -37, 37, 0]], draw);
