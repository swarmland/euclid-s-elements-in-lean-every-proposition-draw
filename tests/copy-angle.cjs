const testConstruction=require("./construction.cjs");
const {angle,length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(23,"On a given straight line and at a point on it to construct a rectilineal angle equal to a given rectilineal angle.",async({positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E,F,G}=await positions();
    const close=(x,y)=>assert.ok(Math.abs(x-y)<0.0001, x+" differs from "+y);
    close(angle(D,C,E),angle(B,A,G));
    close(length(C,D),length(A,F));close(length(C,E),length(A,G));close(length(D,E),length(F,G));
    close(length(A,B),length(A,F)+length(F,B));
    console.log("PASS copied angle and corresponding sides",angle(B,A,G));
  }
  await check();await setSlider(0,.92);await setSlider(1,.93);await check();
  await setSlider(1,.08);await setSlider(2,.1);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
