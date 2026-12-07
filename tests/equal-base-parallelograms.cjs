const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(36,"Parallelograms which are on equal bases and in the same parallels are equal to one another.",async({page,positions,setSlider})=>{
  async function check(reverse){
    const {A,B,C,D,E,F,G,H}=await positions();
    assert.equal(length(B,C),length(F,G));assert.equal(G[0]<F[0],reverse);
    assert.ok(Math.abs(area(A,B,C,D)-area(E,F,G,H))<.0001);
    assert.equal(A[1],H[1]);assert.equal(B[1],F[1]);console.log("PASS equal bases and both areas",reverse,area(E,F,G,H));
  }
  await check(false);await setSlider(1,.03);await setSlider(2,.1);await check(false);
  await page.getByRole("checkbox").check();await setSlider(0,.84);await setSlider(3,.3);await check(true);
}).catch(e=>{console.error(e);process.exitCode=1;});
