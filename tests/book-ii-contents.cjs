const {chromium}=require("playwright");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch();
  try{
    const context=await browser.newContext({viewport:{width:375,height:720},recordVideo:{dir:"artifacts/book-ii-contents-demo"}});
    const page=await context.newPage(),errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    await page.goto("http://127.0.0.1:8186/");
    await page.getByRole("link",{name:"Book II contents"}).click();
    await page.getByRole("link",{name:"Book I contents"}).click();
    assert.equal(await page.locator("h1").textContent(),"Book I contents");
    await page.getByRole("link",{name:"Book II contents"}).click();
    const entries=page.locator("main li a");
    assert.equal(await entries.count(),14);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const names=await entries.allTextContents();
    for(let i=0;i<14;i++){
      const href=await entries.nth(i).getAttribute("href");
      assert.equal(href,(i+1)+".html");
      const html=await (await page.request.get(new URL(href,page.url()).href)).text();
      const metadata=await page.evaluate(raw=>{
        const doc=new DOMParser().parseFromString(raw,"text/html");
        return [doc.querySelector("h1").textContent,doc.querySelector("nav a").getAttribute("href")];
      },html);
      assert.deepEqual(metadata,[names[i],"contents.html"]);
    }
    await entries.last().focus();await page.keyboard.press("Enter");
    assert.equal(await page.locator("h1").textContent(),names[13]);
    await page.getByRole("link",{name:"Book II contents"}).click();
    await page.getByRole("link",{name:names[0],exact:true}).click();
    assert.equal(await page.locator("h1").textContent(),names[0]);
    assert.deepEqual(errors,[]);console.log("PASS all 14 numbered entries, matching names, backlinks, keyboard, mobile layout and first/last navigation");
    await context.close();
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
