const compare=require("./book-ii-comparison.cjs");
compare(9,(x,d)=>{
  const half=x+d,long=x+2*d; return [[[x,x],[long,long]],[[half,half],[d,d],[half,half],[d,d]]];
});
