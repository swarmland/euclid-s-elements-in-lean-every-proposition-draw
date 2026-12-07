const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(19, async page => {
  const [radius, direction] = await page.getByRole("slider").all();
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
    const tangent = [b[0] - a[0], b[1] - a[1]];
    const normal = [d[0] - c[0], d[1] - c[1]];
    const cross = (left, right) => left[0] * right[1] - left[1] * right[0];
    close(length(o, p), r);
    close(tangent[0] * normal[0] + tangent[1] * normal[1], 0);
    close(cross([p[0] - a[0], p[1] - a[1]], tangent), 0);
    close(cross([p[0] - c[0], p[1] - c[1]], normal), 0);
    close(cross([o[0] - c[0], o[1] - c[1]], normal), 0);
    assert.ok(length(o, a) > r && length(o, b) > r);
    return {p, r};
  }
  const initial = await check();
  await direction.press("End");
  await radius.press("End");
  const updated = await check();
  assert.ok(updated.r > initial.r);
  assert.notDeepEqual(updated.p, initial.p);
}, {book: "III", statement: "If a straight line touch a circle, and from the point of contact a straight line be drawn at right angles to the tangent, the centre of the circle will be on the straight line so drawn."})
  .catch(error => {console.error(error); process.exitCode = 1;});
