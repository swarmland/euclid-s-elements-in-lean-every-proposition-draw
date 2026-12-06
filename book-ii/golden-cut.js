import {compare} from "./area-comparison.js";
compare([["Length AB",30,100,65]],whole=>{
  const long=whole*(Math.sqrt(5)-1)/2;
  return {marks:[["A",0],["C",long],["B",whole]],left:[[whole,whole-long]],right:[[long,long]],
    readout:"AB × CB = AC² ≈ "+(long*long).toFixed(2)};
});
