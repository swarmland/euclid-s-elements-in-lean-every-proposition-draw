const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(7, async page => {
  const [offset, angle] = await page.getByRole("slider").all();
  async function check() {
    const data = await page.locator("svg").evaluate(svg => {
      const coordinates = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return {
        points: ["O", "P", "N", "F", "X", "Y"].map(coordinates),
        radius: +svg.querySelector("circle:not([id])").getAttribute("r")
      };
    });
    const {points: [o, p, n, f, x, y], radius} = data;
    const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} ≠ ${b}`);
    for (const q of [n, f, x, y]) close(length(o, q), radius);
    assert.ok(f[0] < o[0] && o[0] < p[0] && p[0] < n[0]);
    assert.equal(x[0], y[0]);
    assert.ok(x[1] < 0 && y[1] > 0);
    close(x[1], -y[1]);
    close(length(p, x), length(p, y));
    assert.ok(length(p, n) < length(p, x) && length(p, x) < length(p, f));
    return {fromP: length(p, x), fromFar: length(f, x), p};
  }
  const initial = await check();
  await angle.press("End");
  const closerToFar = await check();
  assert.ok(closerToFar.fromFar < initial.fromFar && initial.fromP < closerToFar.fromP);
  await angle.press("Home");
  const fartherFromFar = await check();
  assert.ok(initial.fromFar < fartherFromFar.fromFar && fartherFromFar.fromP < initial.fromP);
  await offset.press("End");
  assert.notDeepEqual((await check()).p, initial.p);
}, {book: "III", statement: "If on the diameter of a circle a point be taken which is not the centre of the circle, and from the point straight lines fall upon the circle, that will be greatest on which the centre is, the remainder of the same diameter will be least, and of the rest the nearer to the straight line through the centre is always greater than the more remote, and only two equal straight lines will fall from the point on the circle, one on each side of the least straight line."})
  .catch(error => {console.error(error); process.exitCode = 1;});
