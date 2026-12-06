const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(43,"In any parallelogram the complements of the parallelograms about the diameter are equal to one another.",async({positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E,F,G,H,K}=await positions();
    assert.ok(Math.abs(length(A,K)+length(K,C)-length(A,C))<.001);
    const p=area(E,B,F,K),q=area(H,K,G,D),total=area(A,B,C,D);
    assert.ok(p>0 && Math.abs(p-q)<.002);
    assert.ok(Math.abs(total-p-q-area(A,E,K,H)-area(K,F,C,G))<.002);
    console.log("PASS diagonal incidence, complements and partition",p,q,total);
  }
  await check();await setSlider(0,.05);await setSlider(1,.08);await check();
  await setSlider(0,.95);await setSlider(2,.92);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
