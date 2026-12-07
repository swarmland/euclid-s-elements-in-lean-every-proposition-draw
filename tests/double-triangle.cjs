const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const assert=require("node:assert/strict");
testConstruction(41,"If a parallelogram have the same base with a triangle and be in the same parallels, the parallelogram is double of the triangle.",async({positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E}=await positions(),p=area(A,B,C,D),t=area(E,B,C);
    assert.ok(t>0 && Math.abs(p-2*t)<.0001);assert.equal(A[1],E[1]);assert.equal(E[1],D[1]);
    console.log("PASS ratio with shared base",p,t);return {A,D,E};
  }
  await check();await setSlider(3,0);let pts=await check();assert.ok(pts.E[0]<pts.A[0]);
  await setSlider(3,1);await setSlider(0,.1);await setSlider(2,.2);pts=await check();assert.ok(pts.E[0]>pts.D[0]);
}).catch(e=>{console.error(e);process.exitCode=1;});
