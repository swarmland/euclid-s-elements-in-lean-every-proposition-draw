const {chromium} = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({viewport:{width:1120,height:820},
      recordVideo:{dir:"artifacts/sas-demo",size:{width:1120,height:820}}});
    const page = await context.newPage(), errors=[];
    page.on("pageerror", e=>errors.push(e.message));
    page.on("console", m=>{if(m.type()==="error")errors.push(m.text());});
    await page.goto("http://127.0.0.1:8186/book-i/3.html");
    await page.getByText("Proposition 4 →").click();
    assert.match(await page.locator("blockquote").textContent(), /the triangle will be equal to the triangle/);
    const href=await page.getByText("Read the Lean proof").getAttribute("href");
    assert.match(await (await page.request.get(new URL(href,page.url()).href)).text(), /theorem prop04/);
    async function check(reflected) {
      const [abc,def]=await page.locator("svg").evaluate(svg => ["ABC","DEF"].map(names=>{
        const points=[...names].map(name=>{
          const node=svg.querySelector("#point-"+name);
          return [node.cx.baseVal.value,node.cy.baseVal.value];
        });
        const sides=[],angles=[];
        let cross;
        for(let i=0;i<3;i++){
          const p=points[i],q=points[(i+1)%3],r=points[(i+2)%3];
          const x=q[0]-p[0],y=q[1]-p[1],u=r[0]-p[0],v=r[1]-p[1];
          cross=x*v-y*u;
          sides.push(Math.hypot(x,y));
          angles.push(Math.atan2(Math.abs(cross),x*u+y*v));
        }
        return {sides,angles,cross};
      }));
      for(let i=0;i<3;i++){
        assert.ok(Math.abs(abc.sides[i]-def.sides[i])<1e-4);
        assert.ok(Math.abs(abc.angles[i]-def.angles[i])<1e-5);
      }
      assert.equal(abc.cross*def.cross<0,reflected);
      console.log("PASS corresponding sides, angles and orientation", JSON.stringify({abc,def}));
    }
    await check(false);
    const sliders=page.getByRole("slider");
    for (const [i,frac] of [[0,.2],[1,.93],[2,.75]]) {
      const box=await sliders.nth(i).boundingBox();
      await page.mouse.click(box.x+frac*box.width,box.y+box.height/2);
      await check(false);
      await page.waitForTimeout(600);
    }
    await page.getByLabel("Reflect DEF").check();
    await check(true);
    await page.waitForTimeout(700);
    await page.setViewportSize({width:375,height:740});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log("PASS /book-i/4.html, correspondence, reflection, source link, mobile layout and console.");
    await context.close();
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
