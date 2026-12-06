const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(15,"If two straight lines cut one another, they make the vertical angles equal to one another.",async({positions,setSlider,page})=>{
  async function check(){
    const {A,B,C,D,E}=await positions();
    const angle=(p,q)=>{
      const x=p[0]-E[0],y=p[1]-E[1],u=q[0]-E[0],v=q[1]-E[1];
      return Math.atan2(Math.abs(x*v-y*u),x*u+y*v)*180/Math.PI;
    };
    assert.ok(Math.abs(angle(A,B)-180)<1e-4 && Math.abs(angle(C,D)-180)<1e-4);
    assert.ok(Math.abs(angle(A,C)-angle(D,B))<1e-4 && Math.abs(angle(C,B)-angle(A,D))<1e-4);
    const given=Number(await page.getByRole("slider").first().inputValue());
    assert.ok(Math.abs(angle(A,C)-given)<1e-4);
    console.log("PASS straight lines and both vertical pairs",angle(A,C),angle(C,B));
  }
  await check();for(const [i,f] of [[0,.11],[1,.81],[2,.24],[0,.9]]){await setSlider(i,f);await check();}
}).catch(e=>{console.error(e);process.exitCode=1;});
