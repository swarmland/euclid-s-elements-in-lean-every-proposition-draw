const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(21,"If on one of the sides of a triangle, from its extremities, there be constructed two straight lines meeting within the triangle, the straight lines so constructed will be less than the remaining two sides of the triangle, but will contain a greater angle.",async({positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E}=await positions();
    assert.ok(length(A,E)>0 && length(E,C)>0 && Math.abs(length(A,E)+length(E,C)-length(A,C))<1e-4);
    assert.ok(length(B,D)>0 && length(D,E)>0 && Math.abs(length(B,D)+length(D,E)-length(B,E))<1e-4);
    const inner=length(B,D)+length(D,C),outer=length(B,A)+length(A,C);
    assert.ok(inner<outer && angle(B,D,C)>angle(B,A,C));
    console.log("PASS strict interior, path sums and apex angles",inner,outer,angle(B,D,C),angle(B,A,C));
  }
  await check();for(const [i,f] of [[0,.02],[1,.98],[0,.98],[2,.12],[1,.02]]){await setSlider(i,f);await check();}
}).catch(e=>{console.error(e);process.exitCode=1;});
