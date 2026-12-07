const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
function angle(a,b,c) {
  const [x,y]=[a[0]-b[0],a[1]-b[1]], [u,v]=[c[0]-b[0],c[1]-b[1]];
  return Math.atan2(Math.abs(x*v-y*u),x*u+y*v);
}
testConstruction(5,
  "In isosceles triangles the angles at the base are equal to one another, and, if the equal straight lines be produced further; the angles under the base will be equal to one another.",
  async ({positions,setSlider})=>{
    async function check() {
      const {A,B,C,D,E}=await positions();
      const interior=angle(A,B,C),exterior=angle(C,B,D);
      assert.ok(Math.abs(interior-angle(A,C,B))<1e-6);
      assert.ok(Math.abs(exterior-angle(B,C,E))<1e-6);
      assert.ok(Math.abs(interior+exterior-Math.PI)<1e-6);
      console.log("PASS interior and exterior angles",interior,exterior);
    }
    await check();
    for (const [i,f] of [[0,.12],[1,.88],[2,.83],[3,.11]]) {
      const before=await positions();
      await setSlider(i,f);
      const after=await positions();
      if(i===2){assert.notDeepEqual(before.D,after.D);assert.deepEqual(before.E,after.E);}
      if(i===3){assert.notDeepEqual(before.E,after.E);assert.deepEqual(before.D,after.D);}
      await check();
    }
  }).catch(e=>{console.error(e);process.exitCode=1;});
