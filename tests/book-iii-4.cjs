const assert = require("node:assert/strict");
const {length} = require("./measure.cjs");
const testProposition = require("./book-ii-page.cjs");

const sub = ([a,b], [x,y]) => [a-x,b-y];
const cross = ([a,b], [x,y]) => a*y-b*x;

testProposition(4, async page => {
  const [offset, first, second] = await page.getByRole("slider").all();
  async function check(expectOneMidpoint) {
    const [a,b,c,d,o,p,radius] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const point = svg.querySelector("#point-"+name);
        return [+point.getAttribute("cx"), +point.getAttribute("cy")];
      };
      return [read("A"),read("B"),read("C"),read("D"),read("O"),read("P"),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    for (const endpoint of [a,b,c,d]) assert.ok(Math.abs(length(o,endpoint)-radius)<1e-6);
    for (const [left,right] of [[a,b],[c,d]]) {
      const chord = sub(right,left), size = length(left,right);
      assert.ok(Math.abs(cross(chord,sub(p,left)))/size<1e-6);
      assert.ok(Math.abs(cross(chord,sub(o,left)))/size>1);
      assert.ok(Math.abs(length(left,p)+length(p,right)-size)<1e-6);
    }
    assert.ok(Math.abs(cross(sub(b,a),sub(d,c)))/(length(a,b)*length(c,d))>0.05);
    const midAB = Math.abs(length(a,p)-length(p,b))<1e-6;
    const midCD = Math.abs(length(c,p)-length(p,d))<1e-6;
    assert.equal(midAB,false);
    assert.equal(midCD,expectOneMidpoint);
    return [a,b,c,d,p];
  }
  const initial = await check(false);
  await offset.press("End");
  await first.press("Home");
  assert.notDeepEqual(await check(false),initial);
  await second.press("End");
  await check(true);
}, {book:"III", statement:"If in a circle two straight lines cut one another which are not through the centre, they do not bisect one another."})
  .catch(error=>{console.error(error);process.exitCode=1;});
