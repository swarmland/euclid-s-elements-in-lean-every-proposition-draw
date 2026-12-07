const assert = require("node:assert/strict");
const {length} = require("./measure.cjs");
const testProposition = require("./book-ii-page.cjs");

const delta = ([a,b], [x,y]) => [a-x,b-y];
const dot = ([a,b], [x,y]) => a*x+b*y;
const cross = ([a,b], [x,y]) => a*y-b*x;

testProposition(3, async page => {
  const [direction, offset, position] = await page.getByRole("slider").all();
  async function check() {
    const [a,b,o,m,p,radius] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const point = svg.querySelector("#point-"+name);
        return [+point.getAttribute("cx"), +point.getAttribute("cy")];
      };
      return [read("A"),read("B"),read("O"),read("M"),read("P"),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const chord = delta(b,a), chordLength = length(a,b);
    const centered = Number(await position.inputValue())===50;
    assert.ok(Math.abs(length(a,o)-radius)<1e-6);
    assert.ok(Math.abs(length(b,o)-radius)<1e-6);
    assert.ok(Math.abs(cross(chord,delta(o,a)))/chordLength>1);
    assert.ok(Math.abs(cross(chord,delta(p,a)))/chordLength<1e-6);
    assert.ok(length(m,[(a[0]+b[0])/2,(a[1]+b[1])/2])<1e-6);
    assert.equal(Math.abs(length(a,p)-length(p,b))<1e-6,centered);
    assert.equal(Math.abs(dot(chord,delta(p,o)))<1e-6,centered);
    return [a,b];
  }
  const original = await check();
  await direction.press("End");
  await offset.press("Home");
  assert.notDeepEqual(await check(),original);
  await position.press("Home");
  await check();
  await position.press("End");
  await position.press("ArrowLeft");
  await check();
}, {book:"III", statement:"If in a circle a straight line through the centre bisect a straight line not through the centre, it also cuts it at right angles; and if it cut it at right angles, it also bisects it."})
  .catch(error=>{console.error(error);process.exitCode=1;});
