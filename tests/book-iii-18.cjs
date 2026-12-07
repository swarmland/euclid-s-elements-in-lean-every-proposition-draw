const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(18, async page => {
  const [radius, tilt] = await page.getByRole("slider").all();
  async function check(tangent) {
    const [o, p, a, b, q, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return dot ? [+dot.getAttribute("cx"), +dot.getAttribute("cy")] : null;
      };
      return [...["O", "P", "A", "B", "Q"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    close((p[0] - a[0]) * dy - (p[1] - a[1]) * dx, 0);
    close(length(o, p), r);
    const radialDot = (p[0] - o[0]) * dx + (p[1] - o[1]) * dy;
    if (tangent) {
      close(radialDot, 0);
      assert.equal(q, null);
      assert.ok(length(o, a) > r && length(o, b) > r);
    } else {
      assert.ok(Math.abs(radialDot) > 1);
      assert.ok(length(p, q) > 1);
      close(length(o, q), r);
      close((q[0] - a[0]) * dy - (q[1] - a[1]) * dx, 0);
    }
    return {r, q};
  }
  const initial = await check(true);
  await tilt.press("End");
  assert.ok((await check(false)).q[1] > 0);
  await tilt.press("Home");
  assert.ok((await check(false)).q[1] < 0);
  await tilt.fill("0");
  await radius.press("End");
  assert.ok((await check(true)).r > initial.r);
}, {book: "III", statement: "If a straight line touch a circle, and a straight line be joined from the centre to the point of contact, the straight line so joined will be perpendicular to the tangent."})
  .catch(error => {console.error(error); process.exitCode = 1;});
