import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";

sliders([["Half-base",28,75,53],["Height",28,90,66],["Extend BD",15,60,42],["Extend CE",15,60,25]],draw);
function draw() {
  const [half,height,bd,ce]=values();
  const a=[140,110-height],b=[140-half,110],c=[140+half,110];
  function extend(p,amount) {
    return p.map((v,i)=>v+amount*(v-a[i])/Math.hypot(half,height));
  }
  const d=extend(b,bd),e=extend(c,ce);
  clear("0 0 280 188");
  region([a,b,c]);
  line(b,d);line(c,e);
  arc(b,a,c,13,"#31675e");arc(c,b,a,13,"#31675e");
  arc(b,c,d,18,"#ac5831");arc(c,e,b,18,"#ac5831");
  for (const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e})) point(name,p);
  const interior=Math.atan2(height,half)*180/Math.PI;
  report("Base angles "+interior.toFixed(1)+"° · Angles under the base "+(180-interior).toFixed(1)+"°");
}
