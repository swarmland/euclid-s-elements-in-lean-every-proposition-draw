import {angleDegrees,arc,clear,point,region,report,sliders,values} from "./drawing.js";
const pair=document.getElementById("pair");
pair.addEventListener("change",draw);
sliders([["A along BC",-27,112,29],["Altitude",12,88,60]],draw);
function draw(){
  const [x,h]=values(),pts=[[x,-h],[0,0],[84,0]];
  clear("-41 -105 168 127");region(pts);
  let sum=0;
  pts.forEach((v,i)=>{
    const name="ABC"[i],p=pts[(i+1)%3],q=pts[(i+2)%3];
    if(pair.value.includes(name)){arc(v,p,q,10,"#ac5831");sum+=angleDegrees(p,v,q);}
    point(name,v);
  });
  report("∠"+pair.value[0]+" + ∠"+pair.value[1]+" = "+sum.toFixed(1)+"° < 180°");
}
