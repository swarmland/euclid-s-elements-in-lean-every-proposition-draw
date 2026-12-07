const {chromium}=require("playwright");
const assert=require("node:assert/strict");
module.exports=async function testProposition(n,exercise,{book="II",previousPage,statement} = {}){
  const slug="book-"+book.toLowerCase(), proposition="Book "+book+"."+n;
  const browser=await chromium.launch();
  try{
    const context=await browser.newContext({viewport:{width:1120,height:800},recordVideo:{dir:"artifacts/"+slug+"-"+n}});
    const page=await context.newPage(),errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    await page.goto("http://127.0.0.1:8186/"+(previousPage ?? (n===1?"book-i/48.html":slug+"/"+(n-1)+".html")));
    await page.getByRole("link",{name:proposition+" →",exact:true}).click();
    await page.waitForFunction(()=>document.querySelector("output")?.textContent.length>0);
    const href=await page.getByText("Read the Lean proof").getAttribute("href");
    assert.match(await (await page.request.get(new URL(href,page.url()).href)).text(),new RegExp("theorem prop"+String(n).padStart(2,"0")+"\\b"));
    const quote=await page.locator("blockquote").innerText();
    if(statement)assert.equal(quote,statement);else assert.ok(quote.length>25);
    await exercise(page);
    await page.setViewportSize({width:375,height:720});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
    console.log("PASS "+proposition+" geometry, proof link, mobile width and console");await context.close();
  }finally{await browser.close();}
};
