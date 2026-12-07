const svg = document.querySelector("svg");
const inputs = [];
const points = [];
for (const [label, initial] of [["A x", -24], ["A y", 0], ["B x", 24], ["B y", 0]]) {
  const wrapper = document.createElement("label");
  const input = document.createElement("input");
  input.type = "range";
  input.min = -50;
  input.max = 50;
  input.value = initial;
  wrapper.append(label, input);
  document.querySelector("fieldset").append(wrapper);
  inputs.push(input);
  input.addEventListener("input", draw);
}
for (const name of ["A", "B", "C"]) {
  const group = document.createElementNS(svg.namespaceURI, "g");
  group.innerHTML = '<circle r="1.2" fill="#ad512e"/><text x="2" y="-2"></text>';
  group.querySelector("text").textContent = name;
  svg.querySelector("#points").append(group);
  points.push(group);
}
function draw() {
  const [ax, ay, bx, by] = inputs.map(input => Number(input.value));
  const dx = bx - ax, dy = by - ay;
  const radius = Math.hypot(dx, dy);
  const cx = (ax + bx - Math.sqrt(3) * dy) / 2;
  const cy = (ay + by + Math.sqrt(3) * dx) / 2;
  // Reflect the mathematical y-axis into screen coordinates.
  const coords = [[ax, -ay], [bx, -by], [cx, -cy]];
  const padding = radius + 8;
  svg.setAttribute("viewBox", [Math.min(ax, bx) - padding, Math.min(-ay, -by) - padding,
    Math.abs(dx) + 2 * padding, Math.abs(dy) + 2 * padding].join(" "));
  coords.forEach(([x, y], i) => points[i].setAttribute("transform", 'translate(' + x + ' ' + y + ')'));
  for (const [i, id] of ["ca", "cb"].entries()) {
    const circle = document.getElementById(id);
    circle.setAttribute("cx", coords[i][0]);
    circle.setAttribute("cy", coords[i][1]);
    circle.setAttribute("r", radius);
  }
  points[2].style.display = radius ? "" : "none";
  document.getElementById("triangle").setAttribute("d", radius ? "M" + coords.join(" L") + " Z" : "");
  document.querySelector("output").textContent = radius
    ? "AB = AC = BC ≈ " + radius.toFixed(2)
    : "The endpoints coincide. Move A or B to construct a triangle.";
}
draw();
