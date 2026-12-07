import {angleDegrees,arc,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Inclination",-25,25,12],["Gap above EF",20,50,32],["Gap below EF",20,50,38]],draw);
function draw(){
  const [degrees,above,below]=values(),m=Math.tan(degrees*Math.PI/180);
  clear("-15 -95 165 190");
  const [g,h,k]=[-above,0,below].map(y=>[65,y]);
  line(g,k,"#ac5831");
  for(const [p,names] of [[g,"ABG"],[h,"EFH"],[k,"CDK"]]){
    const left=[5,p[1]-60*m],right=[125,p[1]+60*m];
    line(left,right);arc(p,right,[p[0],p[1]+10],8,"#31675e");
    point(names[0],left);point(names[1],right);point(names[2],p);
  }
  line(k,[65,k[1]+13],"#ac5831");
  const theta=angleDegrees([125,60*m],h,k);
  report("Three equal angles of "+theta.toFixed(1)+"° · outer lines separated vertically by "+(above+below));
}
