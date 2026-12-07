const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");

const statement = "In a given circle to inscribe a triangle equiangular with a given triangle.";

testProposition(2, async page => {
  const sample = async (radius) => {
    const [a, b, c, d, e, f, o] = await page.evaluate(() =>
      [..."ABCDEFO"].map(name => {
        const dot = document.getElementById("point-" + name);
        return [dot.cx.baseVal.value, dot.cy.baseVal.value];
      }));
    const distance = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
    const cosine = (p, q, r) =>
      (distance(p, q) ** 2 + distance(q, r) ** 2 - distance(p, r) ** 2) /
      (2 * distance(p, q) * distance(q, r));
    for (const v of [d, e, f]) assert.ok(Math.abs(distance(v, o) - radius) < 0.0001);
    for (const [p, q] of [[[a, b, c], [d, e, f]], [[b, c, a], [e, f, d]],
      [[c, a, b], [f, d, e]]]) {
      assert.ok(Math.abs(cosine(...p) - cosine(...q)) < 0.00001);
    }
    return cosine(a, c, b);
  };
  const setRange = async (name, value) => {
    await page.getByRole("slider", {name}).evaluate((slider, setting) => {
      slider.value = setting;
      slider.dispatchEvent(new Event("input"));
    }, value);
  };
  const initialAngle = await sample(60);
  await setRange("Apex position", 70);
  await setRange("Apex height", 48);
  await setRange("Circle radius", 48);
  assert.ok(Math.abs(await sample(48)) < 0.00001);
  await setRange("Apex position", 111);
  await setRange("Apex height", 32);
  assert.ok(Math.abs(await sample(48) - initialAngle) > 0.2);
  assert.equal(await page.getByRole("link", {name: "Heath’s translation"}).getAttribute("href"),
    "https://www.claymath.org/library/historical/euclid/files/elem.4.2.html");
}, {book: "IV", previousPage: "book-iv/1.html", statement})
  .catch(error => { console.error(error); process.exitCode = 1; });
