import {clear,line,point,region,report,sliders,values} from "./drawing.js";
const side=document.getElementById("side");
side.addEventListener("change",draw);
sliders([["A along BC",5,79,27],["Altitude",0,74,53]],draw);
function draw(){
  const [x,h]=values(),pts={A:[x,-h],B:[0,0],C:[84,0]};
  clear("-15 -91 115 110");region(Object.values(pts));
  const [first,last]=side.value,middle=[..."ABC"].find(p=>!side.value.includes(p));
  const p=pts[first],q=pts[middle],r=pts[last],len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  line(p,q,"#31675e",3);line(q,r,"#31675e",3);line(p,r,"#ac5831",2);
  for(const [name,v] of Object.entries(pts))point(name,v);
  const total=len(p,q)+len(q,r),direct=len(p,r);
  const relation=(!h && middle==="A") ? " = " : " > ";
  report((h?"":"Collinear · ")+first+middle+" + "+middle+last+" = "+total.toFixed(3)+relation+direct.toFixed(3)+" = "+first+last);
}
