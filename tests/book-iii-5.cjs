const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(5, async page => {
  const [left, right, distance] = await page.getByRole("slider").all();
  async function check() {
    const [a,b,p,q,r,s] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const point = svg.querySelector("#point-"+name);
        return [+point.getAttribute("cx"), +point.getAttribute("cy")];
      };
      const radii = Array.from(svg.querySelectorAll("circle:not([id])"), c=>+c.getAttribute("r"));
      return [read("A"),read("B"),read("P"),read("Q"),...radii];
    });
    assert.ok(length(a,b)>0);
    assert.ok(length(p,q)>0);
    for (const intersection of [p,q]) {
      assert.ok(Math.abs(length(a,intersection)-r)<1e-6);
      assert.ok(Math.abs(length(b,intersection)-s)<1e-6);
    }
    assert.ok(Math.abs(r-s)<length(a,b) && length(a,b)<r+s);
    return [a,b,p,q,r,s];
  }
  const initial = await check();
  await left.press("Home");
  await right.press("End");
  await distance.press("Home");
  assert.notDeepEqual(await check(),initial);
  await distance.press("End");
  await right.press("Home");
  await check();
}, {book:"III", statement:"If two circles cut one another, they will not have the same centre."})
  .catch(error=>{console.error(error);process.exitCode=1;});
