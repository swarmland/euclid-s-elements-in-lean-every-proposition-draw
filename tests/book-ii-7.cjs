const compare=require("./book-ii-comparison.cjs");
compare(7,(x,y)=>{
  const whole=x+y; return [[[whole,whole],[y,y]],[[whole,y],[whole,y],[x,x]]];
});
