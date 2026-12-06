import {angleDegrees,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["AB",28,76,57],["Shear of AC",-35,35,20],["Height",16,60,43]],draw);
function draw(){
  const [w,x,h]=values(),a=[0,0],b=[w,0],c=[x,-h],d=[x+w,-h];
  clear("-50 -78 179 102");region([a,b,c]);region([d,c,b]).setAttribute("fill","#f2dac7");
  line(c,b,"#ac5831",2);
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d}))point(name,p);
  report("AB = CD = "+w+" · AC = BD = "+Math.hypot(x,h).toFixed(1)+" · ∠A = ∠D = "+angleDegrees(b,a,c).toFixed(1)+"° · ∠B = ∠C = "+angleDegrees(a,b,d).toFixed(1)+"° · Each triangle area "+(w*h/2).toFixed(1));
}
