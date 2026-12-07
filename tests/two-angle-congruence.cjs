const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(26,"If two triangles have the two angles equal to two angles respectively, and one side equal to one side, namely, either the side adjoining the equal angles, or that subtending one of the equal angles, they will also have the remaining sides equal to the remaining sides and the remaining angle to the remaining angle.",async({page,positions,setSlider})=>{
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.001,a+" differs from "+b);
  for(const side of ["BC","CA","AB"]){
    await page.getByRole("combobox").selectOption(side);
    await setSlider(0,side==="BC"?.92:.18);await setSlider(2,side==="AB"?.82:.4);
    const p=await positions(),{A,B,C,D,E,F}=p;
    const [b,c,s]=await page.getByRole("slider").evaluateAll(nodes=>nodes.map(n=>+n.value));
    close(length(p[side[0]],p[side[1]]),s);
    close(angle(A,B,C),b);close(angle(B,C,A),c);close(angle(D,E,F),b);close(angle(E,F,D),c);
    close(angle(B,A,C),angle(E,D,F));
    close(length(A,B),length(D,E));close(length(B,C),length(E,F));close(length(C,A),length(F,D));
    console.log("PASS corresponding sides and angles for given side",side);
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
