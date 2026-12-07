const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({viewport:{width:1120,height:780},
      recordVideo:{dir:"artifacts/cut-demo", size:{width:1120,height:780}}});
    const page = await context.newPage(), errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if(m.type()==="error") errors.push(m.text()); });
    await page.goto("http://127.0.0.1:8186/book-i/2.html");
    await page.getByText("Proposition 3 →").click();
    assert.equal(await page.locator("blockquote").textContent(),
      "Given two unequal straight lines, to cut off from the greater a straight line equal to the less.");
    const href = await page.getByText("Read the Lean proof").getAttribute("href");
    assert.match(await (await page.request.get(new URL(href,page.url()).href)).text(), /theorem prop03/);
    const inputs = page.getByRole("slider");
    async function check() {
      const [fraction,cross,ae,ad,pq,radius] = await page.locator("svg").evaluate(svg=>{
        function vector(first,second) {
          const a=svg.querySelector("#point-"+first), b=svg.querySelector("#point-"+second);
          return [b.cx.baseVal.value-a.cx.baseVal.value,b.cy.baseVal.value-a.cy.baseVal.value];
        }
        const ab=vector("A","B"), ae=vector("A","E"), ad=vector("A","D"), pq=vector("P","Q");
        return [(ae[0]*ab[0]+ae[1]*ab[1])/(ab[0]**2+ab[1]**2),ae[0]*ab[1]-ae[1]*ab[0],
          Math.hypot(...ae),Math.hypot(...ad),Math.hypot(...pq),svg.querySelector("circle").r.baseVal.value];
      });
      assert.ok(fraction>0 && fraction<1 && Math.abs(cross)<1e-3);
      for (const length of [ae,ad,radius]) assert.ok(Math.abs(length-pq)<1e-4);
      console.log("PASS E inside AB, AE = AD = PQ = radius", {fraction,cross,ae,ad,pq,radius});
    }
    await page.locator("#point-E").waitFor({state:"attached"});
    await check();
    for (const [i,frac] of [[1,.2],[2,.93],[5,.18]]) {
      const box=await inputs.nth(i).boundingBox();
      await page.mouse.click(box.x+frac*box.width,box.y+box.height/2);
      await check();
      await page.waitForTimeout(600);
    }
    for(let i=0;i<8;i++)await inputs.nth(i).press("Home");
    assert.match(await page.locator("output").textContent(), /nonzero/);
    await inputs.nth(2).press("End");
    await inputs.nth(6).press("End");
    assert.match(await page.locator("output").textContent(), /equal/);
    await inputs.nth(2).press("ArrowLeft");
    assert.match(await page.locator("output").textContent(), /longer than AB/);
    await inputs.nth(6).press("ArrowLeft");
    await inputs.nth(6).press("ArrowLeft");
    await check();
    await page.setViewportSize({width:375,height:720});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log("PASS /book-i/3.html, Heath text, proof link, equal lengths, reversed ordering, zero lengths, mobile layout and console.");
    await context.close();
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
