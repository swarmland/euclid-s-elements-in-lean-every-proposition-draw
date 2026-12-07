const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

module.exports = (number, statement) => testProposition(number, async page => {
  const slider = page.getByRole("slider");
  async function check(major) {
    const [o, a, b, p, q, t, u, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "A", "B", "P", "Q", "T", "U"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} ≠ ${b}`);
    const angle = (p, a, b) => {
      const v = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]];
      return Math.atan2(Math.abs(v[0] * w[1] - v[1] * w[0]), v[0] * w[0] + v[1] * w[1]);
    };
    for (const point of [a, b, p, q]) close(length(o, point), r);
    assert.equal(a[0], t[0]);
    assert.equal(a[0], u[0]);
    assert.ok(t[1] > a[1] && u[1] < a[1]);
    const inscribed = angle(p, a, b), other = angle(q, a, b);
    const alongArc = angle(a, u, b), alternate = angle(a, t, b);
    close(inscribed, alternate);
    close(other, alongArc);
    close(inscribed + alongArc, Math.PI);
    if (major === undefined) {
      close(inscribed, Math.PI / 2);
      close(alongArc, Math.PI / 2);
    } else if (major) {
      assert.ok(inscribed < Math.PI / 2 && alongArc > Math.PI / 2);
    } else {
      assert.ok(inscribed > Math.PI / 2 && alongArc < Math.PI / 2);
    }
  }
  await check();
  await slider.press("Home");
  await check(true);
  await slider.press("End");
  await check(false);
}, {book: "III", statement});
