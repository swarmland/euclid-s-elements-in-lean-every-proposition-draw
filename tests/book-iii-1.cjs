const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

const sub = ([a,b], [x,y]) => [a-x,b-y];
const dot = ([a,b], [x,y]) => a*x+b*y;
const cross = ([a,b], [x,y]) => a*y-b*x;

testProposition(1, async page => {
  const [position, radius, pointB, pointC] = await page.getByRole("slider").all();
  async function check() {
    const values = await page.locator("svg").evaluate(svg => {
      const coords = name => {
        const point = svg.querySelector("#point-"+name);
        return [+point.getAttribute("cx"), +point.getAttribute("cy")];
      };
      const segment = name => {
        const path = svg.querySelector("#bisector-"+name);
        return [path.getPointAtLength(0), path.getPointAtLength(path.getTotalLength())].map(p=>[p.x,p.y]);
      };
      const given = svg.querySelector("circle:not([id])");
      return {
        a: coords("A"), b: coords("B"), c: coords("C"), m: coords("M"), n: coords("N"), o: coords("O"),
        ab: segment("ab"), bc: segment("bc"),
        givenRadius: +given.getAttribute("r"),
      };
    });
    const {a,b,c,m,n,o,ab,bc,givenRadius} = values;
    for (const boundary of [a,b,c]) assert.ok(Math.abs(length(boundary,o)-givenRadius)<1e-4);
    for (const [first,second,midpoint,[start,end]] of [[a,b,m,ab],[b,c,n,bc]]) {
      assert.ok(length(midpoint,first)>0);
      assert.ok(length(midpoint,[(first[0]+second[0])/2,(first[1]+second[1])/2])<1e-4);
      const bisector = sub(end,start), chord = sub(second,first);
      assert.ok(Math.abs(dot(bisector,chord))/(length(start,end)*length(first,second))<1e-5);
      for (const p of [midpoint,o]) assert.ok(Math.abs(cross(bisector,sub(p,start)))/length(start,end)<1e-4);
    }
    return values;
  }
  const initial = await check();
  await pointB.press("Home");
  await pointC.press("End");
  const changedChords = await check();
  assert.notDeepEqual(changedChords.b,initial.b);
  assert.notDeepEqual(changedChords.c,initial.c);
  await position.press("End");
  await radius.press("Home");
  const movedCircle = await check();
  assert.ok(length(movedCircle.o,initial.o)>10);
  assert.notEqual(movedCircle.givenRadius,initial.givenRadius);
}, {book:"III", previousPage:"book-ii/14.html", statement:"To find the centre of a given circle."})
  .catch(error=>{console.error(error);process.exitCode=1;});
