import {sliders,values} from "./drawing.js";
import {strip} from "./area-strip.js";
sliders([["A along the parallel",-60,112,12],["D along the parallel",-60,112,70],["Height",12,65,37]],()=>{
  const [x,y,h]=values(),b=[0,0],c=[52,0];
  strip([[x,-h],b,c],[[y,-h],b,c],["ABC","DBC"]);
});
