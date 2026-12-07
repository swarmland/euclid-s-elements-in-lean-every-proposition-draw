const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(34, async page => {
  const [radius, target] = await page.getByRole("slider").all();
  async function check(expected) {
    const [o, a, b, p, q, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "A", "B", "P", "Q"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const angle = vertex => {
      const direction = p => Math.atan2(p[1] - vertex[1], p[0] - vertex[0]);
      const turn = Math.abs(direction(a) - direction(b));
      return Math.min(turn, 2 * Math.PI - turn) * 180 / Math.PI;
    };
    for (const point of [a, b, p, q]) close(length(o, point), r);
    assert.ok(p[0] > a[0] && q[0] > a[0]);
    assert.ok(length(p, q) > 0);
    close(angle(p), expected);
    close(angle(q), expected);
    return r;
  }
  const initial = await check(90);
  await target.press("Home");
  await check(30);
  await target.press("End");
  await check(149);
  await radius.press("End");
  assert.ok(await check(149) > initial);
}, {book: "III", statement: "From a given circle to cut off a segment admitting an angle equal to a given rectilineal angle."})
  .catch(error => {console.error(error); process.exitCode = 1;});
