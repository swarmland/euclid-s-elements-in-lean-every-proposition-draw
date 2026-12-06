import {sliders,values} from "./drawing.js";
import {hinges} from "./hinges.js";
const u=42,v=33;
const opening=base=>Math.acos((u*u+v*v-base*base)/(2*u*v))*180/Math.PI;
sliders([["Base BC",10,74,60],["Base EF",10,74,29]],()=>{
  const [bc,ef]=values();
  hinges(u,v,opening(bc),opening(ef));
});
