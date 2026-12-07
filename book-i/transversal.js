import {angleDegrees,arc,clear,line,point,report} from "./drawing.js";

export function transversal(inclination,shift,mode){
  const m=Math.tan(inclination*Math.PI/180);
  const g=[80,50],h=[80+shift,110];
  const at=(p,k)=>[p[0]+k,p[1]+k*m];
  const a=at(g,-47),b=at(g,47),c=at(h,-47),d=at(h,47);
  const e=[80-.5*shift,20],f=[80+1.5*shift,140];
  clear("0 0 185 158");line(a,b);line(c,d);line(e,f,"#ac5831");
  const interior=mode==="interior",alternate=mode==="alternate";
  const p=alternate?a:interior?h:e,q=alternate?h:b;
  arc(g,p,q,12,"#ac5831");arc(h,g,d,12,"#31675e");
  for(const [name,v] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f,G:g,H:h}))point(name,v);
  const first=angleDegrees(p,g,q),second=angleDegrees(g,h,d);
  report((alternate?"∠AGH ":interior?"∠BGH ":"∠EGB ")+first.toFixed(1)+"° · ∠GHD "+second.toFixed(1)+"° · "+(interior?"Sum "+(first+second).toFixed(1)+"°":"Equal angles"));
}
