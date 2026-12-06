const compare=require("./book-ii-comparison.cjs");
compare(8,(x,y)=>{
  const w=x+y; return [[[w,y],[w,y],[w,y],[w,y],[x,x]],[[w+y,w+y]]];
});
