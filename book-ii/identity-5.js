import {compare} from "./area-comparison.js";
compare([["Short part AD", 12, 38, 23], ["Offset DM", 4, 27, 13]],(x,d)=>{
  const half=x+d, long=half+d;
  return {marks:[["A",0],["D",x],["M",half],["B",2*half]],
    left:[[x,long],[d,d]],
    right:[[half,half]]};
});
