const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(6,
  "If in a triangle two angles be equal to one another, the sides which subtend the equal angles will also be equal to one another.",
  async ({positions,setSlider,page})=>{
    async function check() {
      const {A,B,C}=await positions();
      const len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
      const angle=(p,q,r)=>{
        const x=p[0]-q[0],y=p[1]-q[1],u=r[0]-q[0],v=r[1]-q[1];
        return Math.atan2(Math.abs(x*v-y*u),x*u+y*v)*180/Math.PI;
      };
      const expected=Number(await page.getByRole("slider").nth(1).inputValue());
      assert.ok(Math.abs(angle(A,B,C)-expected)<1e-4 && Math.abs(angle(A,C,B)-expected)<1e-4);
      assert.ok(Math.abs(len(A,B)-len(A,C))<1e-4);
      console.log("PASS base angles and opposite sides",expected,len(A,B),len(A,C));
    }
    await check();
    for(const [i,f] of [[0,.9],[1,.8],[2,.13],[1,.1]]) {
      const before=await positions();
      await setSlider(i,f);
      assert.notDeepEqual(before,await positions());
      await check();
    }
  }).catch(e=>{console.error(e);process.exitCode=1;});
