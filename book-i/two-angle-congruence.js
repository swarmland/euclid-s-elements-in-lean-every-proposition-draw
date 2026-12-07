import {arc,clear,line,point,report,sliders,values} from "./drawing.js";
const side=document.querySelector("#side");
side.addEventListener("change",draw);
sliders([["Angle B and E",16,83,60],["Angle C and F",16,83,45],["Given length",22,60,42]],draw);
function draw(){
  const [beta,gamma,given]=values(),alpha=180-beta-gamma,rad=Math.PI/180;
  const unit={BC:Math.sin(alpha*rad),CA:Math.sin(beta*rad),AB:Math.sin(gamma*rad)};
  const scale=given/unit[side.value],base=scale*unit.BC,arm=scale*unit.AB;
  const x=arm*Math.cos(beta*rad),height=arm*Math.sin(beta*rad),gap=32;
  const vertices=[[x,-height],[0,0],[base,0],[2*base+gap-x,-height],[2*base+gap,0],[base+gap,0]];
  clear([-13,-height-18,2*base+gap+30,height+35].join(" "));
  for(const [offset,names] of [[0,"ABC"],[3,"DEF"]]){
    const [a,b,c]=vertices.slice(offset,offset+3);
    for(const [name,p,q] of [["BC",b,c],["CA",c,a],["AB",a,b]])
      line(p,q,name===side.value?"#ac5831":"#365b50",name===side.value?3:2);
    arc(b,a,c,Math.min(7,base/6),"#31675e");arc(c,b,a,Math.min(7,base/6),"#31675e");
    [a,b,c].forEach((p,i)=>point(names[i],p));
  }
  report("∠A = ∠D = "+alpha+"° · AB = DE = "+(scale*unit.AB).toFixed(1)+" · BC = EF = "+base.toFixed(1)+" · CA = FD = "+(scale*unit.CA).toFixed(1));
}
