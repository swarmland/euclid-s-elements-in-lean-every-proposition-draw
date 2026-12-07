const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(6, async page => {
  const [larger, smaller] = await page.getByRole("slider").all();
  const contact = page.getByRole("combobox",{name:"Contact"});
  async function check(internal) {
    const [a,b,p,r,s] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const point = svg.querySelector("#point-"+name);
        return [+point.getAttribute("cx"), +point.getAttribute("cy")];
      };
      const radii = Array.from(svg.querySelectorAll("circle:not([id])"), c=>+c.getAttribute("r"));
      return [read("A"),read("B"),read("P"),...radii];
    });
    assert.ok(r>s && s>0);
    assert.equal(length(a,p),r);
    assert.equal(length(b,p),s);
    assert.equal(length(a,b),internal?r-s:r+s);
    assert.ok(length(a,b)>0);
    if (internal) assert.ok(a[0]<b[0] && b[0]<p[0]);
    else assert.ok(a[0]<p[0] && p[0]<b[0]);
    return [a,b,p,r,s];
  }
  const external = await check(false);
  await larger.press("End");
  await smaller.press("Home");
  assert.notDeepEqual(await check(false),external);
  await contact.selectOption("internal");
  const internal = await check(true);
  await larger.press("Home");
  await smaller.press("End");
  assert.notDeepEqual(await check(true),internal);
}, {book:"III", statement:"If two circles touch one another, they will not have the same centre."})
  .catch(error=>{console.error(error);process.exitCode=1;});
