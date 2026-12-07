const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(22, async page => {
  const [bSlider, cSlider, dSlider] = await page.getByRole("slider").all();
  async function check() {
    const [vertices, r] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [["A", "B", "C", "D"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} ≠ ${b}`);
    const angles = [-1, 0, 1, 2].map(k => {
      const p = vertices[k + 1];
      const a = vertices[(k + 4) % 4], b = vertices[(k + 6) % 4];
      const angleAt = v => Math.atan2(v[1] - p[1], v[0] - p[0]);
      const separation = Math.abs(angleAt(a) - angleAt(b));
      return Math.min(separation, 2 * Math.PI - separation);
    });
    for (const p of vertices) close(length(p, [0, 0]), r);
    close(angles[0] + angles[2], Math.PI);
    close(angles[1] + angles[3], Math.PI);
    return angles;
  }
  const initial = await check();
  await bSlider.press("Home");
  await cSlider.press("End");
  await dSlider.press("Home");
  assert.notDeepEqual(await check(), initial);
}, {book: "III", statement: "The opposite angles of quadrilaterals in circles are equal to two right angles."})
  .catch(error => {console.error(error); process.exitCode = 1;});
