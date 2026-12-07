import {clear,line,point,report,sliders,values} from "./drawing.js";
import {showComparison} from "./side-angle.js";
sliders([["Angle B",14,112,55],["Angle C",14,112,40],["Base BC",30,85,63]],draw);
function draw(){
  const [beta,gamma,s]=values(),b=[0,0],c=[s,0];
  if(beta+gamma>=180){
    clear("-16 -55 118 90");line(b,c);point("B",b);point("C",c);
    report("The base angles must add to less than 180° for the rays to meet.");return;
  }
  const rad=d=>d*Math.PI/180,ab=s*Math.sin(rad(gamma))/Math.sin(rad(beta+gamma));
  showComparison([ab*Math.cos(rad(beta)),-ab*Math.sin(rad(beta))],b,c);
}
