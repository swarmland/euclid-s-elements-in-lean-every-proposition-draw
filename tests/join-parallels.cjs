const testConstruction=require("./construction.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(33,"The straight lines joining equal and parallel straight lines (at the extremities which are) in the same directions (respectively) are themselves also equal and parallel.",async({page,positions,setSlider})=>{
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.0001);
  async function check(){
    const {A,B,C,D}=await positions();
    close(length(A,B),length(C,D));close(length(A,C),length(B,D));
    for(const i of [0,1]){close(B[i]-A[i],D[i]-C[i]);close(C[i]-A[i],D[i]-B[i]);}
    console.log("PASS connector vectors and lengths",length(A,C));
  }
  await check();await setSlider(0,.9);await setSlider(1,.08);await setSlider(2,.8);await check();
  await page.getByRole("checkbox").check();
  const {A,B,C,D}=await positions();
  assert.ok(Math.abs(length(A,D)-length(B,C))>1);assert.match(await page.locator("output").textContent(),/Crossed endpoints/);
}).catch(e=>{console.error(e);process.exitCode=1;});
