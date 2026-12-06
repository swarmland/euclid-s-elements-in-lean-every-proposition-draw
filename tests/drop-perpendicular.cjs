const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(12,"To a given infinite straight line, from a given point which is not on it, to draw a perpendicular straight line.",async({positions,setSlider,page})=>{
  const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
  async function check(){
    const {A,B,C,H,E,G}=await positions();
    const x=B[0]-A[0],y=B[1]-A[1],u=C[0]-H[0],v=C[1]-H[1];
    assert.ok(Math.abs(x*u+y*v)<1e-3 && len(C,H)>0);
    for(const p of [H,E,G])assert.ok(Math.abs(x*(p[1]-A[1])-y*(p[0]-A[0]))<1e-3);
    assert.ok(Math.abs(len(C,E)-len(C,G))<1e-4 && Math.abs(len(E,H)-len(H,G))<1e-4);
    console.log("PASS chord endpoints, chord midpoint and right angle",len(C,H),len(E,H));
    return ((H[0]-A[0])*x+(H[1]-A[1])*y)/(x*x+y*y);
  }
  await check();await setSlider(0,.98);assert.ok(await check()>1);
  for(const [i,f] of [[1,.15],[2,.9],[3,.77]]){await setSlider(i,f);await check();}
  const before=await positions();await setSlider(2,.18);assert.deepEqual(before.H,(await positions()).H);
}).catch(e=>{console.error(e);process.exitCode=1;});
