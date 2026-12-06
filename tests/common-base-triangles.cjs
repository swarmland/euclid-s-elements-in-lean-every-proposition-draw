const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const assert=require("node:assert/strict");
testConstruction(37,"Triangles which are on the same base and in the same parallels are equal to one another.",async({positions,setSlider})=>{
  async function check(){
    const {A,B,C,D}=await positions();assert.equal(A[1],D[1]);
    assert.ok(area(A,B,C)>0 && Math.abs(area(A,B,C)-area(D,B,C))<1e-4);
    console.log("PASS two moving apexes and a shared base",area(A,B,C));return {A,B,C,D};
  }
  await check();await setSlider(0,0);await setSlider(1,1);const {A,B,C,D}=await check();
  assert.ok(A[0]<B[0] && D[0]>C[0]);await setSlider(2,.1);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
