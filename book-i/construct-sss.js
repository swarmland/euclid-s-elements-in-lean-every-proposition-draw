import {circle,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Radius FK",10,90,45],["Base FG",10,90,75],["Radius GK",10,90,60]],draw);
function draw(){
  const [u,s,v]=values(),f=[0,0],g=[s,0];
  const left=Math.min(-u,s-v)-10,right=Math.max(u,s+v)+10,top=Math.max(u,v)+10;
  clear([left,-top,right-left,2*top].join(" "));circle(f,u);circle(g,v);line(f,g);point("F",f);point("G",g);
  if(u+v<s){report("The circles are separate. FK + GK is shorter than FG.");return;}
  if(Math.abs(u-v)>s){report("One circle lies inside the other. There is no intersection.");return;}
  const x=(s*s+u*u-v*v)/(2*s);
  if(u+v===s || Math.abs(u-v)===s){
    point("K",[x,0]);report("The circles are tangent. The three vertices lie on one line.");return;
  }
  const k=[x,-Math.sqrt(Math.max(0,u*u-x*x))];
  line(f,k);line(g,k);point("K",k);
  report("FK = "+u+" · FG = "+s+" · GK = "+v);
}
