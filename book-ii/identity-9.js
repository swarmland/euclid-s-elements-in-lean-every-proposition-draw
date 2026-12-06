import {compare} from "./area-comparison.js";
compare([["Shorter part", 12, 38, 23], ["Distance between cuts", 4, 27, 13]],(x,d)=>{
  const h=x+d,l=h+d;
  return {marks:[["A",0],["D",x],["M",h],["B",2*h]],
    left:[[x,x],[l,l]],
    right:[[h,h],[d,d],[h,h],[d,d]]};
});
