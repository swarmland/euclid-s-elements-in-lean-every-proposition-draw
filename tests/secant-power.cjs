const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

module.exports = (number, converse, statement) => testProposition(number, async page => {
  const [distance, angle] = await page.getByRole("slider").all();
  async function check(tangent) {
    const [o, p, a, b, t, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "P", "A", "B", "T"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    for (const point of [a, b, t]) close(length(o, point), r);
    assert.ok(length(o, p) > r);
    const near = length(p, a), far = length(p, b);
    assert.ok(near < far);
    const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]];
    close(u[0] * v[1] - u[1] * v[0], 0);
    assert.ok(u[0] * v[0] + u[1] * v[1] > 0);
    const dot = (t[0] - o[0]) * (p[0] - t[0]) + (t[1] - o[1]) * (p[1] - t[1]);
    const product = near * far;
    const square = length(p, t) ** 2;
    close(product, length(o, p) ** 2 - r ** 2);
    if (tangent) {
      close(product, square);
      close(dot, 0);
    } else {
      assert.ok(dot > 0);
      assert.ok(product - square > 1);
    }
    return {near, far, product};
  }
  const initial = await check(true);
  await angle.press("End");
  const closerToTangent = await check(true);
  assert.ok(closerToTangent.near > initial.near && closerToTangent.far < initial.far);
  await distance.press("End");
  assert.ok((await check(true)).product > initial.product);
  if (converse) {
    const candidate = page.getByRole("combobox", {name: "Boundary point T"});
    await candidate.selectOption("other");
    await check(false);
    await candidate.selectOption("tangent");
    await check(true);
  }
}, {book: "III", statement});
