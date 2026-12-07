const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(24,"If two triangles have the two sides equal to two sides respectively, but have the one of the angles contained by the equal straight lines greater than the other, they will also have the base greater than the base.",async({page,positions,setSlider})=>{
  async function check(order){
    const {A,B,C,D,E,F}=await positions();
    assert.ok(Math.abs(length(A,B)-length(D,E))<1e-4);
    assert.ok(Math.abs(length(A,C)-length(D,F))<1e-4);
    const sign=n=>Math.abs(n)<1e-4?0:Math.sign(n);
    assert.equal(sign(angle(B,A,C)-angle(E,D,F)),order);
    assert.equal(sign(length(B,C)-length(E,F)),order);
    console.log("PASS corresponding arms and base comparison",order);
  }
  await check(1);await setSlider(0,.2);await setSlider(1,.8);await check(1);
  const inputs=page.getByRole("slider");
  await inputs.nth(2).press("Home");await check(-1);
  await inputs.nth(3).press("Home");await check(0);
}).catch(e=>{console.error(e);process.exitCode=1;});
