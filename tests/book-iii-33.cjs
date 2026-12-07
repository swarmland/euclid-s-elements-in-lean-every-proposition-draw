const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(33, async page => {
  const [width, target] = await page.getByRole("slider").all();
  async function check(expected) {
    const [o, a, b, p, q, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "A", "B", "P", "Q"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} ≠ ${b}`);
    const ordinaryAngle = vertex => {
      const direction = point => Math.atan2(point[1] - vertex[1], point[0] - vertex[0]);
      const turn = Math.abs(direction(a) - direction(b));
      return Math.min(turn, 2 * Math.PI - turn) * 180 / Math.PI;
    };
    for (const dot of [a, b, p, q]) close(length(o, dot), r);
    assert.ok(p[1] < a[1] && q[1] < a[1]);
    close(ordinaryAngle(p), expected);
    close(ordinaryAngle(q), expected);
    return length(a, b);
  }
  const initial = await check(90);
  await target.press("Home");
  await check(32);
  await target.press("End");
  await check(148);
  await width.press("End");
  assert.ok(await check(148) > initial);
}, {book: "III", statement: "On a given straight line to describe a segment of a circle admitting an angle equal to a given rectilineal angle."})
  .catch(error => {console.error(error); process.exitCode = 1;});
