const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const assert=require("node:assert/strict");
testConstruction(35,"Parallelograms which are on the same base and in the same parallels are equal to one another.",async({page,positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E,F}=await positions(),first=area(A,B,C,D),second=area(E,B,C,F);
    assert.ok(first>0 && Math.abs(first-second)<1e-4);
    assert.equal(A[1],E[1]);assert.equal(D[1],F[1]);assert.equal(B[1],C[1]);
    console.log("PASS parallelograms on the same base",first,second);return {A,D,E,F};
  }
  const shear=page.getByRole("slider").nth(2);
  await check();await shear.press("End");let p=await check();assert.ok(p.E[0]>p.D[0]);
  await shear.press("Home");p=await check();assert.ok(p.F[0]<p.A[0]);await setSlider(1,.15);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
