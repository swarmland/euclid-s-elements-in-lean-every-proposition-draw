const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(31,"Through a given point to draw a straight line parallel to a given straight line.",async({positions,setSlider})=>{
  const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
  async function check(){
    const {A,B,C,D,E,F}=await positions();
    assert.ok(Math.abs(cross(B,C,D))<.002 && Math.abs(cross(E,F,A))<.002);
    assert.ok(Math.abs(cross(B,C,A))>1 && Math.abs(angle(A,D,C)-angle(D,A,E))<.001);
    assert.ok(Math.abs((C[1]-B[1])/(C[0]-B[0])-(F[1]-E[1])/(F[0]-E[0]))<.0001);
    console.log("PASS parallel through A and alternate angles",angle(A,D,C));
  }
  await check();await setSlider(0,.9);await setSlider(2,.05);await check();
  await setSlider(1,.1);await setSlider(3,.05);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
