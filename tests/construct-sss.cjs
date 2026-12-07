const testConstruction=require("./construction.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(22,"Out of three straight lines, which are equal to three given straight lines, to construct a triangle: thus it is necessary that two of the straight lines taken together in any manner should be greater than the remaining one.",async({page,positions,setSlider})=>{
  const inputs=page.getByRole("slider"),out=page.locator("output");
  async function check(){
    const {F,G,K}=await positions();
    const sizes=await inputs.evaluateAll(nodes=>nodes.map(n=>+n.value));
    const lengths=[length(F,K),length(F,G),length(G,K)];
    lengths.forEach((l,i)=>assert.ok(Math.abs(l-sizes[i])<1e-4));
    assert.ok(Math.abs(K[1])>0);
    console.log("PASS two intersecting circles and prescribed lengths",lengths);
  }
  await check();await setSlider(0,.8);await check();
  await inputs.nth(0).press("Home");await inputs.nth(2).press("Home");await inputs.nth(1).press("End");
  assert.match(await out.textContent(),/separate/);
  await inputs.nth(1).press("Home");for(let i=0;i<10;i++)await inputs.nth(1).press("ArrowRight");
  assert.match(await out.textContent(),/tangent/);assert.equal((await positions()).K[1],0);
  await inputs.nth(0).press("End");assert.match(await out.textContent(),/inside/);
  await inputs.nth(2).press("End");await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
