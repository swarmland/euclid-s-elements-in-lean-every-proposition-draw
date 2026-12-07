const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(40,"Equal triangles which are on equal bases and on the same side are also in the same parallels.",async({page,positions,setSlider})=>{
  async function check(reverse){
    const {A,B,C,D,E,F}=await positions(),target=Number(await page.getByRole("slider").first().inputValue());
    assert.equal(F[0]<E[0],reverse);assert.equal(length(B,C),length(E,F));
    assert.ok(Math.abs(area(A,B,C)-target)<.001 && Math.abs(area(D,E,F)-target)<.001);
    assert.ok((D[1]-B[1])*(A[1]-B[1])>0 && Math.abs(A[1]-D[1])<.0001 && D[0]!==A[0]);
    console.log("PASS equal areas on equal bases and apex displacement",reverse,target);
  }
  await check(false);await setSlider(0,.05);await setSlider(1,.91);await setSlider(2,.92);await check(false);
  await page.getByRole("checkbox").check();await setSlider(3,.03);await check(true);
}).catch(e=>{console.error(e);process.exitCode=1;});
