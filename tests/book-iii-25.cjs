const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(25, async page => {
  const [horizontal, height] = await page.getByRole("slider").all();
  async function check() {
    const [a, b, p, m, n, o, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["A", "B", "P", "M", "N", "O"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const dot = (a, b, m, n) => (b[0] - a[0]) * (n[0] - m[0]) + (b[1] - a[1]) * (n[1] - m[1]);
    for (const q of [a, b, p]) close(length(o, q), r);
    for (const k of [0, 1]) {
      close(2 * m[k], a[k] + b[k]);
      close(2 * n[k], a[k] + p[k]);
    }
    close(dot(a, b, m, o), 0);
    close(dot(a, p, n, o), 0);
    assert.ok(length(m, o) > 0 && length(n, o) > 0);
    return o;
  }
  const initial = await check();
  await horizontal.press("Home");
  await height.press("End");
  assert.notDeepEqual(await check(), initial);
}, {book: "III", statement: "Given a segment of a circle, to describe the complete circle of which it is a segment."})
  .catch(error => {console.error(error); process.exitCode = 1;});
