const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(13,"If a straight line set up on a straight line make angles, it will make either two right angles or angles equal to two right angles.",async({positions,setSlider,page})=>{
  async function check(){
    const {A,B,C,D}=await positions();
    const angle=(p,q)=>{
      const x=p[0]-B[0],y=p[1]-B[1],u=q[0]-B[0],v=q[1]-B[1];
      return Math.atan2(Math.abs(x*v-y*u),x*u+y*v)*180/Math.PI;
    };
    const left=angle(C,A),right=angle(A,D);
    assert.ok(Math.abs(left+right-180)<1e-4 && Math.abs(angle(C,D)-180)<1e-4);
    assert.ok(Math.abs(right-Number(await page.getByRole("slider").first().inputValue()))<1e-4);
    console.log("PASS adjacent angles",left,right);
    return left;
  }
  assert.ok(Math.abs(await check()-90)<1e-4);
  assert.match(await page.locator("output").textContent(),/Two right angles/);
  await setSlider(1,.84);assert.ok(Math.abs(await check()-90)<1e-4);
  await setSlider(0,.18);assert.ok(await check()>90);
  await setSlider(0,.86);assert.ok(await check()<90);
}).catch(e=>{console.error(e);process.exitCode=1;});
