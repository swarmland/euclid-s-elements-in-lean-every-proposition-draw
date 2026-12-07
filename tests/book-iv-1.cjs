const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");

const statement = "Into a given circle to fit a straight line equal to a given straight line which is not greater than the diameter of the circle.";

testProposition(1, async page => {
  const setRange = async (name, value) => {
    await page.getByRole("slider", {name}).evaluate((slider, setting) => {
      slider.value = setting;
      slider.dispatchEvent(new Event("input"));
    }, value);
  };
  const check = async (radius, percentage) => {
    const {a, b, c, d, o} = await page.evaluate(() => {
      const coords = name => {
        const dot = document.getElementById("point-" + name);
        return [dot.cx.baseVal.value, dot.cy.baseVal.value];
      };
      return {a: coords("A"), b: coords("B"), c: coords("C"), d: coords("D"), o: coords("O")};
    });
    const dist = ([ax, ay], [bx, by]) => Math.hypot(ax - bx, ay - by);
    const expected = 2 * radius * percentage / 100;
    for (const [actual, target] of [[dist(a, o), radius], [dist(b, o), radius],
      [dist(a, b), expected], [dist(c, d), expected]]) {
      assert.ok(Math.abs(actual - target) < 0.0001, `${actual} ≠ ${target}`);
    }
    assert.equal(a[1] === o[1], percentage === 100);
  };
  await check(60, 65);
  await setRange("Circle radius", 48);
  await setRange("Segment length", 10);
  await check(48, 10);
  await setRange("Segment length", 100);
  await check(48, 100);
  assert.match(await page.locator("output").innerText(), /AB is a diameter/);
  assert.equal(await page.getByRole("link", {name: "Heath’s translation"}).getAttribute("href"),
    "https://www.claymath.org/library/historical/euclid/files/elem.4.1.html");
}, {book: "IV", previousPage: "book-iii/37.html", statement})
  .catch(error => { console.error(error); process.exitCode = 1; });
