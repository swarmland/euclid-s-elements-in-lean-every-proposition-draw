const compare=require("./book-ii-comparison.cjs");
compare(5,(x,d)=>{
  const ab=2*(x+d), am=ab/2; return [[[x,ab-x],[am-x,am-x]],[[am,am]]];
});
