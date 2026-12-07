const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

module.exports = (number, diameter, statement) => testProposition(number, async page => {
  const [distanceM, distanceN] = await page.getByRole("slider").all();
  async function check() {
    const {points: [a, b, c, d, o, m, n, e, f], radius} = await page.locator("svg").evaluate(svg => {
      const point = name => {
        const dot = svg.querySelector("#point-" + name);
        return dot ? [+dot.getAttribute("cx"), +dot.getAttribute("cy")] : null;
      };
      return {points: ["A", "B", "C", "D", "O", "M", "N", "E", "F"].map(point),
        radius: +svg.querySelector("circle:not([id])").getAttribute("r")};
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    for (const point of [a, b, c, d]) close(length(point, o), radius);
    assert.equal(a[1], m[1]);
    assert.equal(b[1], m[1]);
    assert.equal(c[1], n[1]);
    assert.equal(d[1], n[1]);
    assert.equal(m[0], o[0]);
    assert.equal(n[0], o[0]);
    close(length(a, m), length(m, b));
    close(length(c, n), length(n, d));
    const ab = length(a, b), cd = length(c, d);
    assert.equal(Math.sign(length(o, m) - length(o, n)), Math.sign(cd - ab));
    if (diameter) {
      assert.equal(length(e, o), radius);
      assert.equal(length(f, o), radius);
      assert.equal(e[1], f[1]);
      assert.equal(e[1], o[1]);
      assert.ok(ab < length(e, f) && cd < length(e, f));
    }
    return Math.sign(ab - cd);
  }

  assert.equal(await check(), diameter ? 1 : 0);
  await distanceM.press("End");
  assert.equal(await check(), -1);
  await distanceN.press("End");
  assert.equal(await check(), 0);
  await distanceM.press("Home");
  assert.equal(await check(), 1);
}, {book: "III", statement});
