const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

module.exports = (number, statement) => testProposition(number, async page => {
  const comparison = page.getByRole("combobox", {name: "Arc comparison"});
  const [radius, edge] = await page.getByRole("slider").all();
  async function check(equal, major) {
    const data = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      const radii = Array.from(svg.querySelectorAll("circle:not([id])"), e => +e.getAttribute("r"));
      return [["O", "A", "B", "P"], ["I", "C", "D", "Q"]].map((labels, k) =>
        ({points: labels.map(read), radius: radii[k],
          length: svg.querySelector("#arc-" + (k === 0 ? "first" : "second")).getTotalLength()}));
    });
    const angle = (v, a, b) => {
      const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]];
      return Math.atan2(Math.abs(u[0] * w[1] - u[1] * w[0]), u[0] * w[0] + u[1] * w[1]);
    };
    const close = (a, b, tolerance = 1e-7) => assert.ok(Math.abs(a - b) < tolerance, `${a} ≠ ${b}`);
    const measures = data.map(({points: [o, a, b, p], radius, length: arcLength}) => {
      for (const q of [a, b, p]) close(length(o, q), radius);
      assert.ok(major ? p[0] > a[0] : p[0] < a[0]);
      const smaller = angle(o, a, b);
      const sweep = major ? 2 * Math.PI - smaller : smaller;
      const inscribed = angle(p, a, b);
      close(inscribed * 2, sweep);
      close(arcLength, radius * sweep, 0.2);
      return {radius, sweep, inscribed, arcLength};
    });
    const [a, b] = measures;
    assert.equal(a.radius, b.radius);
    if (equal) {
      close(a.sweep, b.sweep);
      close(a.inscribed, b.inscribed);
      close(a.arcLength, b.arcLength, 0.05);
    } else {
      assert.ok(a.sweep > b.sweep && a.inscribed > b.inscribed && a.arcLength > b.arcLength);
    }
    return measures;
  }
  const initial = await check(true, false);
  await radius.press("End");
  await edge.press("Home");
  assert.ok((await check(true, false))[0].radius > initial[0].radius);
  await comparison.selectOption("major");
  assert.ok((await check(true, true))[0].sweep > Math.PI);
  await comparison.selectOption("different");
  await check(false, false);
}, {book: "III", statement});
