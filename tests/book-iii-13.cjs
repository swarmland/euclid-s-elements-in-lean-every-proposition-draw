const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(13, async page => {
  const heath = page.getByRole("link", {name: "Heath’s translation"});
  assert.equal(await heath.getAttribute("href"),
    "https://www.claymath.org/library/historical/euclid/files/elem.3.13.html");
  const configuration = page.getByRole("combobox", {name: "Configuration"});
  const [radiusA, radiusB] = await page.getByRole("slider").all();
  async function check(mode) {
    const {a, b, points, r, s} = await page.locator("svg").evaluate(svg => {
      const read = dot => [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      const [r, s] = Array.from(svg.querySelectorAll("circle:not([id])"), dot => +dot.getAttribute("r"));
      return {a: read(svg.querySelector("#point-A")), b: read(svg.querySelector("#point-B")),
        points: Array.from(svg.querySelectorAll("#point-X, #point-Y"), read), r, s};
    });
    const separation = length(a, b);
    assert.equal(points.length, mode === "crossing" ? 2 : 1);
    for (const p of points) {
      assert.ok(Math.abs(length(a, p) - r) < 1e-7);
      assert.ok(Math.abs(length(b, p) - s) < 1e-7);
    }
    if (mode === "internal") {
      assert.equal(separation, r - s);
      assert.ok(a[0] < b[0] && b[0] < points[0][0]);
    } else if (mode === "touching") {
      assert.equal(separation, r + s);
      assert.ok(a[0] < points[0][0] && points[0][0] < b[0]);
    } else {
      assert.ok(r - s < separation && separation < r + s);
      assert.ok(points[0][1] < 0 && points[1][1] > 0);
    }
    return separation;
  }
  const internal = await check("internal");
  await radiusA.press("End");
  await radiusB.press("Home");
  assert.notEqual(await check("internal"), internal);
  await configuration.selectOption("touching");
  await check("touching");
  await configuration.selectOption("crossing");
  await check("crossing");
}, {book: "III", statement: "A circle does not touch a circle at more points than one, whether it touch it internally or externally."})
  .catch(error => {console.error(error); process.exitCode = 1;});
