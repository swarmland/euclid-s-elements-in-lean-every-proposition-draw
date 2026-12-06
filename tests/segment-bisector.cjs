const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(10,"To bisect a given finite straight line.",async({positions,setSlider,page})=>{
  const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
  async function check(){
    const {A,B,C,D}=await positions();
    const ab=len(A,B),ad=len(A,D),db=len(D,B);
    const given=Number(await page.getByRole("slider").first().inputValue());
    const angle=(p,q)=>{
      const x=p[0]-C[0],y=p[1]-C[1],u=q[0]-C[0],v=q[1]-C[1];
      return Math.atan2(Math.abs(x*v-y*u),x*u+y*v);
    };
    assert.ok(Math.abs(ab-given)<1e-4 && Math.abs(ad-db)<1e-4 && Math.abs(ad+db-ab)<1e-4 && ad>0);
    assert.ok(Math.abs(len(A,C)-ab)<1e-4 && Math.abs(len(B,C)-ab)<1e-4);
    assert.ok(Math.abs(angle(A,D)-angle(D,B))<1e-5);
    console.log("PASS strict midpoint, equilateral triangle, apex bisector",ad,db,ab);
  }
  await check();for(const [i,f] of [[0,.2],[1,.92],[2,.14],[0,.91]]){await setSlider(i,f);await check();}
}).catch(e=>{console.error(e);process.exitCode=1;});
