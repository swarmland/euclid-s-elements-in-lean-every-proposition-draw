const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(42,"To construct, in a given rectilineal angle, a parallelogram equal to a given triangle.",async({page,positions,setSlider})=>{
  async function check(){
    const {A,B,C,X,U,V,W,Z}=await positions(),theta=Number(await page.getByRole("slider").nth(2).inputValue());
    assert.ok(Math.abs(area(A,B,C)-area(X,U,Z,W))<.002);
    assert.ok(Math.abs(angle(U,X,V)-theta)<.001 && Math.abs(angle(U,X,W)-theta)<.001);
    for(const i of [0,1])assert.ok(Math.abs((U[i]-X[i])-(Z[i]-W[i]))<1e-4);
    console.log("PASS prescribed ray and triangle area",theta,area(X,U,Z,W));
  }
  await check();await setSlider(2,.94);await setSlider(0,.82);await check();
  await setSlider(1,.1);await setSlider(2,.05);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
