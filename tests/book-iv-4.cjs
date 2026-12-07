const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");

const statement = "In a given triangle to inscribe a circle.";

testProposition(4, async page => {
  const sample = async () => {
    const {points, radius} = await page.evaluate(() => ({
      points: [..."ABCOPQR"].map(name => {
        const dot = document.getElementById("point-" + name);
        return [dot.cx.baseVal.value, dot.cy.baseVal.value];
      }),
      radius: document.querySelector("svg circle:not([id])").r.baseVal.value,
    }));
    const vertices = points.slice(0, 3), [ox, oy] = points[3];
    assert.ok(radius > 0);
    for (const [i, [px, py]] of points.slice(4).entries()) {
      const [ax, ay] = vertices[i], [bx, by] = vertices[(i + 1) % 3];
      const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy);
      const fraction = ((px - ax) * dx + (py - ay) * dy) / length ** 2;
      assert.ok(fraction > 0 && fraction < 1);
      assert.ok(Math.abs((px - ax) * dy - (py - ay) * dx) / length < 0.0001);
      assert.ok(Math.abs((px - ox) * dx + (py - oy) * dy) / length < 0.0001);
      assert.ok(Math.abs(Math.hypot(px - ox, py - oy) - radius) < 0.0001);
    }
    return radius;
  };
  const setRange = async (name, value) => {
    await page.getByRole("slider", {name}).evaluate((slider, setting) => {
      slider.value = setting;
      slider.dispatchEvent(new Event("input"));
    }, value);
  };
  const original = await sample();
  await setRange("Apex position", 65);
  await setRange("Apex height", 55);
  assert.ok(await sample() < original);
  await setRange("Apex position", 150);
  await setRange("Apex height", 150);
  assert.ok(await sample() > original);
  assert.equal(await page.getByRole("link", {name: "Heath’s translation"}).getAttribute("href"),
    "https://www.claymath.org/library/historical/euclid/files/elem.4.4.html");
}, {book: "IV", previousPage: "book-iv/3.html", statement})
  .catch(error => { console.error(error); process.exitCode = 1; });
