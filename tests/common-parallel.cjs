const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(30,"Straight lines parallel to the same straight line are also parallel to one another.",async({positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E,F,G,H,K}=await positions();
    const slope=(p,q)=>(q[1]-p[1])/(q[0]-p[0]);
    const m=slope(E,F);
    assert.ok(Math.abs(m-slope(A,B))<1e-5 && Math.abs(m-slope(C,D))<1e-5);
    assert.ok(A[1]-m*A[0]<E[1]-m*E[0] && E[1]-m*E[0]<C[1]-m*C[0]);
    assert.ok(Math.abs(angle(B,G,K)-angle(F,H,K))<.001);
    console.log("PASS three parallel directions and distinct intercepts",m);
  }
  await check();await setSlider(0,.02);await setSlider(1,.92);await check();
  await setSlider(0,.94);await setSlider(2,.05);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
