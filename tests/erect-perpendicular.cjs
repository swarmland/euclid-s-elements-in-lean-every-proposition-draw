const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(11,"To draw a straight line at right angles to a given straight line from a given point on it.",async({positions,setSlider,page})=>{
  const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
  async function check(){
    const {A,B,C,D,E,F}=await positions();
    const x=B[0]-A[0],y=B[1]-A[1],u=F[0]-C[0],v=F[1]-C[1];
    assert.ok(Math.abs(x*v-y*u)>1 && Math.abs(x*u+y*v)<.003);
    for(const p of [C,D,E])assert.ok(Math.abs(x*(p[1]-A[1])-y*(p[0]-A[0]))<.003);
    assert.ok(Math.abs(len(D,C)-len(C,E))<1e-4 && Math.abs(len(D,F)-len(E,F))<1e-4 && Math.abs(len(D,E)-len(E,F))<1e-4);
    console.log("PASS symmetric marks, equilateral construction and perpendicular",len(D,C),x*u+y*v);
  }
  await check();for(const [i,f] of [[0,.35],[1,.9],[2,.86]]){await setSlider(i,f);await check();}
  await page.getByRole("slider").nth(2).press("End");await check();
  for(const key of ["Home","End"]){await page.getByRole("slider").first().press(key);await check();}
}).catch(e=>{console.error(e);process.exitCode=1;});
