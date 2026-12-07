const compare=require("./book-ii-comparison.cjs");
compare(6,(h,e)=>{
  const ab=h+h, ae=ab+e; return [[[ae,e],[h,h]],[[ae-h,ae-h]]];
});
