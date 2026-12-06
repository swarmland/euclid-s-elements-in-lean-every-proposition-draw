const bookII=require("./book-ii-page.cjs");
const assert=require("node:assert/strict");
module.exports=(n,exterior)=>bookII(n,async page=>{
  const sliders=page.getByRole("slider");
  for(const key of ["Home","End","ArrowLeft"]){
    await sliders.first().press(key);await sliders.nth(1).press(key);await sliders.last().press(key);
    const [a,b,c,f]=await Promise.all(["A","B","C","F"].map(name=>page.locator("#point-"+name).evaluate(p=>[+p.getAttribute("cx"),+p.getAttribute("cy")])));
    assert.equal(f[1],b[1]);assert.equal(b[1],c[1]);assert.equal(a[0],f[0]);assert.ok(a[1]<f[1]);
    assert.ok(exterior?f[0]<b[0]:b[0]<f[0]&&f[0]<c[0]);
    const sq=(u,v)=>(u[0]-v[0])**2+(u[1]-v[1])**2;
    const correction=2*(c[0]-b[0])*Math.abs(f[0]-b[0]);
    assert.equal(sq(a,c)-sq(a,b)-sq(b,c),exterior?correction:-correction);
    if(!exterior)assert.ok(sq(a,b)+sq(a,c)>sq(b,c));
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
