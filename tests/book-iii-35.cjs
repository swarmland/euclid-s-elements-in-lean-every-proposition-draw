const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(35, async page => {
  const [offset, directions] = await page.getByRole("slider").all();
  async function check() {
    const [o, p, a, b, c, d, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "P", "A", "B", "C", "D"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const fromP = q => [q[0] - p[0], q[1] - p[1]];
    for (const point of [a, b, c, d]) close(length(point, o), r);
    for (const [left, right] of [[a, b], [c, d]]) {
      const [u, v] = [left, right].map(fromP);
      close(u[0] * v[1] - u[1] * v[0], 0);
      assert.ok(u[0] * v[0] + u[1] * v[1] < 0);
    }
    assert.notEqual(a[1], c[1]);
    const first = length(p, a) * length(p, b);
    const second = length(p, c) * length(p, d);
    close(first, second);
    close(first, r * r - length(p, o) ** 2);
    return {p, c, power: first};
  }
  const first = await check();
  await directions.press("End");
  assert.notDeepEqual((await check()).c, first.c);
  await offset.press("End");
  assert.ok((await check()).power < first.power);
}, {book: "III", statement: "If in a circle two straight lines cut one another, the rectangle contained by the segments of the one is equal to the rectangle contained by the segments of the other."})
  .catch(error => {console.error(error); process.exitCode = 1;});
