const {chromium}=require("playwright");
const assert=require("node:assert/strict");
module.exports=async function bookII(n,exercise){
  const browser=await chromium.launch();
  try{
    const context=await browser.newContext({viewport:{width:1120,height:800},recordVideo:{dir:"artifacts/book-ii-"+n}});
    const page=await context.newPage(),errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    await page.goto("http://127.0.0.1:8186/"+(n===1?"book-i/48.html":"book-ii/"+(n-1)+".html"));
    await page.getByRole("link",{name:"Book II."+n+" →",exact:true}).click();
    await page.waitForFunction(()=>document.querySelector("output")?.textContent.length>0);
    const href=await page.getByText("Read the Lean proof").getAttribute("href");
    assert.match(await (await page.request.get(new URL(href,page.url()).href)).text(),new RegExp("theorem prop"+String(n).padStart(2,"0")+"\\b"));
    assert.ok((await page.locator("blockquote").innerText()).length>25);
    await exercise(page);
    await page.setViewportSize({width:375,height:720});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
    console.log("PASS Book II."+n+" geometry, proof link, mobile width and console");await context.close();
  }finally{await browser.close();}
};
