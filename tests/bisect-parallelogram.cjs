const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(34,"In parallelogrammic areas the opposite sides and angles are equal to one another, and the diameter bisects the areas.",async({positions,setSlider})=>{
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.001),area=(p,q,r)=>Math.abs((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]))/2;
  async function check(){
    const {A,B,C,D}=await positions();
    close(length(A,B),length(C,D));close(length(A,C),length(B,D));
    close(angle(B,A,C),angle(C,D,B));close(angle(A,B,D),angle(D,C,A));
    close(area(A,B,C),area(D,C,B));close(2*area(A,B,C),length(A,B)*Math.abs(C[1]-A[1]));
    console.log("PASS opposite pairs and triangle areas",area(A,B,C),area(D,C,B));
  }
  await check();await setSlider(1,.03);await setSlider(2,.12);await check();
  await setSlider(0,.96);await setSlider(1,.99);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
