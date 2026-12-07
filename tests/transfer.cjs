const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      viewport: { width: 1120, height: 720 },
      recordVideo: { dir: "artifacts/transfer-demo", size: { width: 1120, height: 720 } }
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto("http://127.0.0.1:8186/");
    await page.getByText("Next · Proposition 2").click();
    assert.equal(await page.locator("blockquote").textContent(),
      "To place at a given point (as an extremity) a straight line equal to a given straight line.");
    const href = await page.getByText("Read the Lean proof").getAttribute("href");
    assert.match(await (await page.request.get(new URL(href, page.url()).href)).text(), /theorem prop02/);
    const sliders = page.getByRole("slider");
    async function check() {
      const lengths = await page.locator("svg").evaluate(svg => {
        function distance(first, second) {
          const a = svg.querySelector("#point-" + first), b = svg.querySelector("#point-" + second);
          return Math.hypot(a.cx.baseVal.value - b.cx.baseVal.value, a.cy.baseVal.value - b.cy.baseVal.value);
        }
        return ["BC","AL","BG","DG","DL","DA","DB"].map(pair => distance(...pair));
      });
      for (const [i, j] of [[0,1],[0,2],[3,4],[5,6]]) assert.ok(Math.abs(lengths[i]-lengths[j]) < 1e-4);
      console.log("PASS BC, AL, BG, DG, DL, DA, DB", lengths);
    }
    await check();
    for (const [i,frac] of [[0,.2],[3,.8],[5,.25]]) {
      const box = await sliders.nth(i).boundingBox();
      await page.mouse.click(box.x+box.width*frac, box.y+box.height/2);
      await check();
      await page.waitForTimeout(650);
    }
    for (let i=0; i<4; i++) await sliders.nth(i).press("Home");
    assert.match(await page.locator("output").textContent(), /A coincides with B/);
    for (let i=4; i<6; i++) await sliders.nth(i).press("Home");
    assert.match(await page.locator("output").textContent(), /nonzero source/);
    await sliders.nth(4).press("End");
    await sliders.nth(0).press("End"); // A=C
    await check();
    await page.setViewportSize({width: 375, height: 720});
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log("PASS /book-i/2.html, Lean link, Heath statement, A=B, B=C, A=C, mobile layout and console.");
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(e => {console.error(e); process.exitCode=1;});
