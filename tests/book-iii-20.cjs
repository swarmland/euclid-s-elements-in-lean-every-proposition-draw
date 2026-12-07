const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(20, async page => {
  const arc = page.getByRole("combobox", {name: "Intercepted arc"});
  const [edge, offset] = await page.getByRole("slider").all();
  async function check(major) {
    const [o, a, b, p, r, path] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "A", "B", "P"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r"),
        svg.querySelector("#intercepted-arc").getAttribute("d")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const angle = (vertex, a, b) => {
      const u = [a[0] - vertex[0], a[1] - vertex[1]];
      const v = [b[0] - vertex[0], b[1] - vertex[1]];
      return Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]);
    };
    for (const q of [a, b, p]) close(length(o, q), r);
    assert.ok(major ? p[0] > a[0] : p[0] < a[0]);
    assert.match(path, new RegExp(` A ${r} ${r} 0 ${major ? "1 0" : "0 1"} `));
    const smaller = angle(o, a, b);
    const sweep = major ? 2 * Math.PI - smaller : smaller;
    const inscribed = angle(p, a, b);
    close(sweep, 2 * inscribed);
    assert.ok(major ? inscribed > Math.PI / 2 : inscribed < Math.PI / 2);
    return {p, sweep};
  }
  const initial = await check(false);
  await offset.press("End");
  assert.notDeepEqual((await check(false)).p, initial.p);
  await arc.selectOption("major");
  const major = await check(true);
  assert.ok(major.sweep > Math.PI);
  await edge.press("Home");
  assert.ok((await check(true)).sweep > major.sweep);
}, {book: "III", statement: "In a circle the angle at the centre is double of the angle at the circumference, when the angles have the same circumference as base."})
  .catch(error => {console.error(error); process.exitCode = 1;});
