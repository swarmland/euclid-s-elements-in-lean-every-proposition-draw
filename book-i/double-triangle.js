import {sliders,values} from "./drawing.js";
import {strip} from "./area-strip.js";
sliders([["Base BC",23,65,47],["Height",14,66,43],["Parallelogram shear",-40,42,8],["Triangle apex",-66,125,76]],()=>{
  const [w,h,s,x]=values(),b=[0,0],c=[w,0];
  strip([[s,-h],b,c,[s+w,-h]],[[x,-h],b,c],["ABCD","EBC"]);
});
