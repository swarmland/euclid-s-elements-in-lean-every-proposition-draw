const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(9, async page => {
  const [horizontal, vertical] = await page.getByRole("slider").all();
  async function check(atCenter) {
    const {center, p, contacts, radius} = await page.locator("svg").evaluate(svg => {
      const point = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return {center: point("O"), p: point("P"), contacts: ["A", "B", "C"].map(point),
        radius: +svg.querySelector("circle:not([id])").getAttribute("r")};
    });
    for (const q of contacts) assert.ok(Math.abs(length(center, q) - radius) < 1e-7);
    const distances = contacts.map(q => length(p, q));
    const spread = Math.max(...distances) - Math.min(...distances);
    if (atCenter) {
      assert.deepEqual(p, center);
      assert.ok(spread < 1e-7);
    } else {
      assert.notDeepEqual(p, center);
      assert.ok(spread > 1);
    }
    return distances;
  }
  await check(true);
  await horizontal.press("End");
  const horizontalDistances = await check(false);
  await vertical.press("Home");
  assert.notDeepEqual(await check(false), horizontalDistances);
}, {book: "III", statement: "If a point be taken within a circle, and more than two equal straight lines fall from the point on the circle, the point taken is the centre of the circle."})
  .catch(error => {console.error(error); process.exitCode = 1;});
