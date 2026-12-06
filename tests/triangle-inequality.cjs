const testConstruction=require("./construction.cjs");
const {length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(20,"In any triangle two sides taken together in any manner are greater than the remaining one.",async({positions,setSlider,page})=>{
  async function all(flat){
    const pts=await positions();
    for(const side of ["BC","CA","AB"]){
      await page.getByRole("combobox", {name:/Direct side/}).selectOption(side);
      const [p,r]=side,q=[..."ABC"].find(n=>!side.includes(n));
      const direct=length(pts[p],pts[r]),sum=length(pts[p],pts[q])+length(pts[q],pts[r]);
      if(flat && q==="A")assert.ok(Math.abs(sum-direct)<1e-6);else assert.ok(sum>direct);
      const display=await page.locator("output").textContent();
      assert.ok(display.includes(sum.toFixed(3)) && display.includes(direct.toFixed(3)));
      assert.equal(display.startsWith("Collinear"),flat);
      console.log("PASS two-leg comparison",side,sum,direct);
    }
  }
  await all(false);await setSlider(0,.9);await all(false);
  const altitude=page.getByRole("slider").nth(1);await altitude.press("Home");await all(true);
  await altitude.press("ArrowRight");await all(false);
}).catch(e=>{console.error(e);process.exitCode=1;});
