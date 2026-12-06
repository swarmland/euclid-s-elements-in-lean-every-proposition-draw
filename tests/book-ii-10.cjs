const compare=require("./book-ii-comparison.cjs");
compare(10,(h,e)=>{
  const whole=2*h+e, extendedHalf=h+e; return [[[whole,whole],[e,e]],[[h,h],[extendedHalf,extendedHalf],[h,h],[extendedHalf,extendedHalf]]];
});
