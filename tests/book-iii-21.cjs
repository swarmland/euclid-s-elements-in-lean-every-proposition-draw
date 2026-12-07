const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(21, async page => {
  const placement = page.getByRole("combobox", {name: "Vertex placement"});
  const [pSlider, qSlider] = await page.getByRole("slider").all();
  async function check(same) {
    const [o, a, b, p, q, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "A", "B", "P", "Q"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
    const sub = (u, v) => [u[0] - v[0], u[1] - v[1]];
    const side = point => cross(sub(b, a), sub(point, a));
    const angle = vertex => {
      const u = sub(a, vertex), v = sub(b, vertex);
      return Math.atan2(Math.abs(cross(u, v)), u[0] * v[0] + u[1] * v[1]);
    };
    for (const point of [a, b, p, q]) close(length(o, point), r);
    assert.ok(length(p, q) > 0);
    if (same) {
      assert.ok(side(p) * side(q) > 0);
      close(angle(p), angle(q));
    } else {
      assert.ok(side(p) * side(q) < 0);
      close(angle(p) + angle(q), Math.PI);
      assert.ok(Math.abs(angle(p) - angle(q)) > 0.1);
    }
    return [p, q];
  }
  const initial = await check(true);
  await pSlider.press("End");
  await qSlider.press("Home");
  const adjusted = await check(true);
  assert.notDeepEqual(adjusted[0], initial[0]);
  assert.notDeepEqual(adjusted[1], initial[1]);
  await placement.selectOption("opposite");
  await check(false);
}, {book: "III", statement: "In a circle the angles in the same segment are equal to one another."})
  .catch(error => {console.error(error); process.exitCode = 1;});
