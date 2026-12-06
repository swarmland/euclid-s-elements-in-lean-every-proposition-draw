import {compare} from "./area-comparison.js";
compare([["Half of the original line", 12, 38, 23], ["Extension", 4, 27, 13]],(h,e)=>{
  const end=2*h+e;
  return {marks:[["A",0],["M",h],["B",2*h],["E",end]],
    left:[[end,end],[e,e]],
    right:[[h,h],[h+e,h+e],[h,h],[h+e,h+e]]};
});
