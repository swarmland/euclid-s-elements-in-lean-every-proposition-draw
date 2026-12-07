const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");

const statement = "About a given triangle to circumscribe a circle.";

testProposition(5, async page => {
  const sample = async () => {
    const {points, radius} = await page.evaluate(() => ({
      points: [..."ABCO"].map(name => {
        const dot = document.getElementById("point-" + name);
        return [dot.cx.baseVal.value, dot.cy.baseVal.value];
      }),
      radius: document.querySelector("svg circle:not([id])").r.baseVal.value,
    }));
    const [a, b, c, o] = points;
    assert.ok(radius > 0);
    for (const [x, y] of [a, b, c]) {
      assert.ok(Math.abs(Math.hypot(x - o[0], y - o[1]) - radius) < 0.0001);
    }
    return {base: a[1], center: o[1], apex: c[1]};
  };
  const setRange = async (name, value) => {
    await page.getByRole("slider", {name}).evaluate((slider, setting) => {
      slider.value = setting;
      slider.dispatchEvent(new Event("input"));
    }, value);
  };
  const acute = await sample();
  assert.ok(acute.apex < acute.center && acute.center < acute.base);
  await setRange("Apex height", 64);
  const right = await sample();
  assert.equal(right.center, right.base);
  await setRange("Apex height", 42);
  await setRange("Apex position", 161);
  const obtuse = await sample();
  assert.ok(obtuse.center > obtuse.base);
  assert.equal(await page.getByRole("link", {name: "Heath’s translation"}).getAttribute("href"),
    "https://www.claymath.org/library/historical/euclid/files/elem.4.5.html");
}, {book: "IV", previousPage: "book-iv/4.html", statement})
  .catch(error => { console.error(error); process.exitCode = 1; });
