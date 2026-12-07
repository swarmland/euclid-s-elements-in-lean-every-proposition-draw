import {compare} from "./area-comparison.js";
compare([["Other part", 12, 38, 23], ["Selected part", 4, 27, 13]],(x,y)=>{
  const s=x+y;
  return {marks:[["A",0],["C",x],["B",s],["D",s+y]],
    left:[[s,y],[s,y],[s,y],[s,y],[x,x]],
    right:[[s+y,s+y]]};
});
