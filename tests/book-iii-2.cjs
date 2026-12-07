const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(2, async page => {
  const [direction, halfAngle, slider] = await page.getByRole("slider").all();
  async function check() {
    const [a,b,o,p,radius] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const point = svg.querySelector("#point-"+name);
        return [+point.getAttribute("cx"), +point.getAttribute("cy")];
      };
      return [read("A"),read("B"),read("O"),read("P"),+svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const t = Number(await slider.inputValue()) / 100;
    const expected = [(1-t)*a[0]+t*b[0],(1-t)*a[1]+t*b[1]];
    assert.ok(length(a,b)>0);
    for (const endpoint of [a,b]) assert.ok(Math.abs(length(o,endpoint)-radius)<1e-6);
    assert.ok(length(p,expected)<1e-6);
    if (t===0 || t===1) {
      assert.ok(Math.abs(length(o,p)-radius)<1e-6);
      assert.equal(await page.locator("output").innerText(),"OP = radius");
    } else {
      assert.ok(length(o,p)<radius-1e-6);
      assert.match(await page.locator("output").innerText(),/^OP < radius/);
    }
    return [a,b];
  }
  const original = await check();
  await slider.press("Home");
  await check();
  await slider.press("End");
  await check();
  await direction.press("End");
  await halfAngle.press("Home");
  await slider.press("ArrowLeft");
  assert.notDeepEqual(await check(),original);
}, {book:"III", statement:"If on the circumference of a circle two points be taken at random, the straight line joining the points will fall within the circle."})
  .catch(error=>{console.error(error);process.exitCode=1;});
