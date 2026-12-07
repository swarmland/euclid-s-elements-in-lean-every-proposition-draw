const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(10, async page => {
  const configuration = page.getByRole("combobox", {name: "Configuration"});
  const [r, s] = await page.getByRole("slider").all();
  async function check(common) {
    const {centers: [a, b], contacts, radii: [r, s]} = await page.locator("svg").evaluate(svg => {
      const read = c => [+c.getAttribute("cx"), +c.getAttribute("cy")];
      return {
        centers: [read(svg.querySelector("#point-A")), read(svg.querySelector("#point-B"))],
        contacts: Array.from(svg.querySelectorAll("#point-X, #point-Y"), read),
        radii: Array.from(svg.querySelectorAll("circle:not([id])"), c => +c.getAttribute("r"))
      };
    });
    const d = length(a, b);
    assert.equal(contacts.length, common);
    for (const q of contacts) {
      assert.ok(Math.abs(length(a, q) - r) < 1e-7);
      assert.ok(Math.abs(length(b, q) - s) < 1e-7);
    }
    if (common === 2) {
      assert.ok(Math.abs(r - s) < d && d < r + s);
      assert.ok(contacts[0][1] < 0 && contacts[1][1] > 0);
    } else if (common === 1) {
      assert.equal(d, r + s);
      assert.equal(contacts[0][1], 0);
    } else {
      assert.ok(d > r + s);
    }
    return d;
  }
  const initial = await check(2);
  await r.press("End");
  await s.press("End");
  assert.notEqual(await check(2), initial);
  await configuration.selectOption("touching");
  const touching = await check(1);
  await configuration.selectOption("separate");
  assert.ok(await check(0) > touching);
}, {book: "III", statement: "A circle does not cut a circle at more points than two."})
  .catch(error => {console.error(error); process.exitCode = 1;});
