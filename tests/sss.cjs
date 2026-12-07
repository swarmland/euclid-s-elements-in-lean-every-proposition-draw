const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(8,"If two triangles have the two sides equal to two sides respectively, and have also the base equal to the base, they will also have the angles equal which are contained by the equal straight lines.",
  async({page,positions,setSlider})=>{
    const controls=page.getByRole("slider");
    async function check(reflected) {
      const {A,B,C,D,E,F}=await positions();
      const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
      const angle=(a,b,c)=>{
        const x=b[0]-a[0],y=b[1]-a[1],u=c[0]-a[0],v=c[1]-a[1];
        return Math.atan2(x*v-y*u,x*u+y*v)*180/Math.PI;
      };
      for(const [i,side,matching] of [[0,len(A,B),len(D,E)],[1,len(A,C),len(D,F)],[2,len(B,C),len(E,F)]]) {
        assert.ok(Math.abs(side-matching)<1e-4 && Math.abs(side-Number(await controls.nth(i).inputValue()))<1e-4);
      }
      const a=angle(A,B,C),d=angle(D,E,F);
      assert.ok(Math.abs(Math.abs(a)-Math.abs(d))<1e-4);assert.equal(a*d<0,reflected);
      assert.ok((await page.locator("output").textContent()).includes(Math.abs(a).toFixed(1)+"°"));
      console.log("PASS corresponding side lengths, included angles and orientation",a,d);
    }
    await check(false); // 45–60–75, a scaled 3–4–5 triangle.
    for(const [i,f] of [[0,.7],[1,.6],[2,.65]]){await setSlider(i,f);await check(false);}
    await page.getByLabel("Reflect DEF").check();await check(true);
    await controls.nth(0).press("Home");await controls.nth(1).press("Home");await controls.nth(2).press("End");
    assert.match(await page.locator("output").textContent(),/cannot form/);
    assert.equal(await page.locator("#point-A").count(),0);
    await controls.nth(2).focus();
    await controls.nth(2).press("Home");
    for(let i=0;i<15;i++)await controls.nth(2).press("ArrowRight");
    assert.match(await page.locator("output").textContent(),/straight line/);
    await controls.nth(2).press("ArrowLeft");await check(true);
  }).catch(e=>{console.error(e);process.exitCode=1;});
