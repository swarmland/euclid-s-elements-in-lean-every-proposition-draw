const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(23, async page => {
  const slider = page.getByRole("slider");
  async function check(equal) {
    const {points: [a, b, o, i, p, q], arcs: [first, second]} = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return {points: ["A", "B", "O", "I", "P", "Q"].map(read),
        arcs: ["first", "second"].map(name => svg.querySelector("#arc-" + name).getAttribute("d"))};
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const at = (x, y) => Math.atan2(y[1] - x[1], y[0] - x[0]);
    const angle = x => {
      const delta = Math.abs(at(x, a) - at(x, b));
      return Math.min(delta, 2 * Math.PI - delta);
    };
    for (const [center, apex] of [[o, p], [i, q]]) {
      close(length(center, a), length(center, b));
      close(length(center, a), length(center, apex));
      assert.ok(apex[0] > a[0]);
    }
    if (equal) {
      close(angle(p), angle(q));
      assert.deepEqual(o, i);
      assert.equal(first, second);
    } else {
      assert.notDeepEqual(o, i);
      assert.ok(Math.abs(angle(p) - angle(q)) > 0.1);
      assert.notEqual(first, second);
    }
  }
  await check(true);
  await slider.press("End");
  await check(false);
  await slider.press("Home");
  await check(false);
  await slider.fill("-12");
  await check(true);
}, {book: "III", statement: "On the same straight line there cannot be constructed two similar and unequal segments of circles on the same side."})
  .catch(error => {console.error(error); process.exitCode = 1;});
