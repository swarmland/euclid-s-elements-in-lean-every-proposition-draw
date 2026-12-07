const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const assert=require("node:assert/strict");
testConstruction(39,"Equal triangles which are on the same base and on the same side are also in the same parallels.",async({page,positions,setSlider})=>{
  async function check(reflected){
    const {A,B,C,D}=await positions(),target=Number(await page.getByRole("slider").first().inputValue());
    for(const height of [A,D])assert.ok(Math.abs(area(B,C,height)-target)<.001);
    assert.equal((A[1]-B[1])*(D[1]-B[1])<0,reflected);
    assert.equal(Math.abs(A[1]-D[1])<.001,!reflected);
    console.log("PASS area hypothesis and apex parallel",target,reflected);
  }
  await check(false);await setSlider(0,.88);await setSlider(1,.08);await check(false);
  await page.getByRole("checkbox").check();await setSlider(2,.9);await check(true);
}).catch(e=>{console.error(e);process.exitCode=1;});
