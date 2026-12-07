const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(17, async page => {
  const [radius, distance] = await page.getByRole("slider").all();
  async function check() {
    const [o, p, m, a, b, rAux, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "P", "M", "A", "B"].map(read),
        ...Array.from(svg.querySelectorAll("circle:not([id])"), element => +element.getAttribute("r"))];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    assert.ok(length(p, o) > r);
    close(length(o, m), rAux);
    close(length(p, m), rAux);
    close(2 * rAux, length(o, p));
    assert.ok(a[1] < 0 && b[1] > 0);
    close(a[0], b[0]);
    close(a[1], -b[1]);
    for (const q of [a, b]) {
      close(length(o, q), r);
      close(length(m, q), rAux);
      close((q[0] - o[0]) * (p[0] - q[0]) + (q[1] - o[1]) * (p[1] - q[1]), 0);
    }
    close(length(p, a), length(p, b));
    close(length(p, a) ** 2 + r ** 2, length(p, o) ** 2);
    return {r, separation: length(p, o)};
  }
  const initial = await check();
  await radius.press("End");
  await distance.press("Home");
  const adjusted = await check();
  assert.ok(adjusted.r > initial.r && adjusted.separation < initial.separation);
}, {book: "III", statement: "From a given point to draw a straight line touching a given circle."})
  .catch(error => {console.error(error); process.exitCode = 1;});
