const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(16, async page => {
  const [radius, angle] = await page.getByRole("slider").all();
  async function check() {
    const [o, p, t, q, m, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "P", "T", "Q", "M"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} ≠ ${b}`);
    close(length(o, p), r);
    close(length(o, q), r);
    assert.ok(length(o, t) > r);
    const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
    assert.ok(dx < 0 && dy < 0);
    assert.equal(p[0], t[0]);
    close(m[0], (p[0] + q[0]) / 2);
    close(m[1], (p[1] + q[1]) / 2);
    assert.ok(length(o, m) < r);
    const fromTangent = Math.atan2(-dx, -dy);
    const fromRadius = Math.atan2(-dy, -dx);
    close(fromTangent + fromRadius, Math.PI / 2);
    return {segment: length(p, q), fromTangent, fromRadius, r};
  }
  const initial = await check();
  await angle.press("Home");
  const closeToTangent = await check();
  assert.ok(closeToTangent.segment < initial.segment);
  assert.ok(closeToTangent.fromTangent < initial.fromTangent);
  assert.ok(initial.fromRadius < closeToTangent.fromRadius);
  await radius.press("End");
  assert.ok((await check()).r > initial.r);
}, {book: "III", statement: "The straight line drawn at right angles to the diameter of a circle from its extremity will fall outside the circle, and into the space between the straight line and the circumference another straight line cannot be interposed; further the angle of the semicircle is greater, and the remaining angle less, than any acute rectilineal angle."})
  .catch(error => {console.error(error); process.exitCode = 1;});
