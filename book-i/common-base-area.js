import {sliders,values} from "./drawing.js";
import {strip} from "./area-strip.js";
sliders([["Base BC",28,68,46],["Height",18,58,40],["Shear of EF",-87,87,24]],()=>{
  const [w,h,x]=values(),a=[-8,-h],b=[0,0],c=[w,0],d=[w-8,-h],e=[x,-h],f=[x+w,-h];
  strip([a,b,c,d],[e,b,c,f],["ABCD","EBCF"]);
});
