const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(27,"If a straight line falling on two straight lines make the alternate angles equal to one another, the straight lines will be parallel to one another.",async({page,positions,setSlider})=>{
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  async function check(matched){
    const {A,B,C,D,E,F,G}=await positions();
    assert.ok(cross(E,F,A)*cross(E,F,D)<0);
    const diff=Math.abs(angle(A,E,F)-angle(E,F,D)),m=(B[1]-A[1])/(B[0]-A[0]),n=(D[1]-C[1])/(D[0]-C[0]);
    if(matched){assert.ok(diff<.001 && Math.abs(m-n)<.0001 && Math.abs(cross(A,B,F))>1);assert.equal(G,undefined);}
    else {assert.ok(diff>1 && Math.abs(m-n)>.01);assert.ok(Math.abs(cross(A,B,G))<.01 && Math.abs(cross(C,D,G))<.01);}
    console.log("PASS alternate angle and extended-line incidence",matched,diff);
  }
  await check(true);await setSlider(0,.25);await setSlider(1,.8);await check(true);
  await page.getByRole("checkbox").uncheck();await check(false);
}).catch(e=>{console.error(e);process.exitCode=1;});
