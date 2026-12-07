const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(32,"In any triangle, if one of the sides be produced, the exterior angle is equal to the two interior and opposite angles, and the three interior angles of the triangle are equal to two right angles.",async({positions,setSlider})=>{
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.001);
  async function check(){
    const {A,B,C,D,E}=await positions(),alpha=angle(C,A,B),beta=angle(A,B,C),gamma=angle(B,C,A);
    close(angle(A,C,D),alpha+beta);close(alpha+beta+gamma,180);
    close(angle(A,C,E),alpha);close(angle(E,C,D),beta);
    close((A[0]-B[0])*(E[1]-C[1]),(A[1]-B[1])*(E[0]-C[0]));
    console.log("PASS exterior split and three-angle sum",alpha,beta,gamma);
  }
  await check();await setSlider(0,0);await setSlider(1,.1);await check();
  await setSlider(0,1);await setSlider(2,.8);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
