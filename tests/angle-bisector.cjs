const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(9,"To bisect a given rectilineal angle.",async({page,positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E,F}=await positions();
    const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
    const angle=(p,q)=>Math.atan2(Math.abs(p[0]*q[1]-p[1]*q[0]),p[0]*q[0]+p[1]*q[1])*180/Math.PI;
    const given=Number(await page.getByRole("slider").first().inputValue());
    const radius=Number(await page.getByRole("slider").nth(1).inputValue());
    assert.ok(Math.abs(len(A,D)-radius)<1e-4 && Math.abs(len(A,E)-radius)<1e-4);
    assert.ok(Math.abs(len(D,E)-len(E,F))<1e-4 && Math.abs(len(D,F)-len(E,F))<1e-4);
    assert.ok(len(A,F)>0 && Math.abs(angle(B,F)-given/2)<1e-4 && Math.abs(angle(F,C)-given/2)<1e-4);
    console.log("PASS cuts, equilateral apex and half angles",radius,len(D,E),angle(B,F),angle(F,C));
  }
  await check();
  for(const [i,f] of [[0,.07],[0,.95],[1,.9],[2,.12]]){await setSlider(i,f);await check();}
}).catch(e=>{console.error(e);process.exitCode=1;});
