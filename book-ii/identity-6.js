import {compare} from "./area-comparison.js";
compare([["Half AM", 12, 38, 23], ["Extension BE", 4, 27, 13]],(h,e)=>{
  const ab=2*h, ae=ab+e, me=h+e;
  return {marks:[["A",0],["M",h],["B",ab],["E",ae]],
    left:[[ae,e],[h,h]],
    right:[[me,me]]};
});
