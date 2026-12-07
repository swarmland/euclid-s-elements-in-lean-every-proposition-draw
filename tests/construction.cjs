const {chromium} = require("playwright");
const assert = require("node:assert/strict");

module.exports = async function testConstruction(number, statement, exercise) {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      viewport: {width:1120,height:800}, recordVideo: {dir:"artifacts/i"+number+"-demo",size:{width:1120,height:800}}
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type()==="error") errors.push(m.text()); });
    await page.goto("http://127.0.0.1:8186/book-i/"+(number-1)+".html");
    await page.getByText("Proposition "+number+" →").click();
    assert.equal(await page.locator("blockquote").textContent(), statement);
    const link = await page.getByText("Read the Lean proof").getAttribute("href");
    assert.match(await (await page.request.get(new URL(link,page.url()).href)).text(),
      new RegExp("theorem prop"+String(number).padStart(2,"0")+"\\b"));
    async function setSlider(index,fraction) {
      const slider=page.getByRole("slider").nth(index);
      if (fraction===0 || fraction===1) {
        await slider.press(fraction===0?"Home":"End");
        return;
      }
      const box=await slider.boundingBox();
      await page.mouse.click(box.x+box.width*fraction,box.y+box.height/2);
      await page.waitForTimeout(500);
    }
    async function positions() {
      return page.locator("svg").evaluate(svg=>Object.fromEntries(
        [...svg.querySelectorAll('circle[id^="point-"]')].map(node=>[
          node.id.slice(6),[node.cx.baseVal.value,node.cy.baseVal.value]
        ])));
    }
    await page.locator('svg circle[id^="point-"]').first().waitFor({state:"attached"});
    await exercise({page,setSlider,positions});
    await page.setViewportSize({width:375,height:720});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log("PASS /book-i/"+number+".html, Heath statement, Lean link, mobile width and console.");
    await context.close();
  } finally { await browser.close(); }
};
