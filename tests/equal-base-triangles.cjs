const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(38,"Triangles which are on equal bases and in the same parallels are equal to one another.",async({page,positions,setSlider})=>{
  async function check(reverse){
    const {A,B,C,D,E,F}=await positions();assert.equal(F[0]<E[0],reverse);
    assert.equal(length(B,C),length(E,F));assert.equal(B[1],E[1]);assert.equal(A[1],D[1]);
    assert.ok(Math.abs(area(A,B,C)-area(D,E,F))<1e-4);
    console.log("PASS separate triangle bases and signed orientation",reverse,area(D,E,F));
  }
  await check(false);await setSlider(1,.91);await setSlider(2,.02);await check(false);
  await page.getByRole("checkbox").check();await setSlider(3,.12);await check(true);
}).catch(e=>{console.error(e);process.exitCode=1;});
