import {circle,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Along line",-74,74,26],["Signed height",-55,55,32],["Half chord",10,44,24],["Direction",-90,90,6]],draw);
function draw(){
  const [s,h,w,deg]=values(),theta=deg*Math.PI/180;
  const at=(u,v)=>[u*Math.cos(theta)-v*Math.sin(theta),u*Math.sin(theta)+v*Math.cos(theta)];
  const a=at(-35,0),b=at(35,0),c=at(s,-h),foot=at(s,0),e=at(s-w,0),g=at(s+w,0);
  const left=at(-130,0),right=at(130,0),radius=Math.hypot(h,w);
  const xs=[left[0],right[0],c[0]-radius,c[0]+radius],ys=[left[1],right[1],c[1]-radius,c[1]+radius];
  clear([Math.min(...xs)-12,Math.min(...ys)-12,Math.max(...xs)-Math.min(...xs)+24,Math.max(...ys)-Math.min(...ys)+24].join(" "));
  line(left,right);point("A",a);point("B",b);point("C",c);
  if(!h){report("C lies on the line. Move C off the line to drop a perpendicular.");return;}
  circle(c,radius);line(c,e,"#91a49b",1);line(c,g,"#91a49b",1);line(c,foot,"#ac5831",2);
  line(at(s+5,0),at(s+5,-Math.sign(h)*5),"#31675e",1);
  line(at(s+5,-Math.sign(h)*5),at(s,-Math.sign(h)*5),"#31675e",1);
  point("H",foot);point("E",e);point("G",g);
  report("CH = "+Math.abs(h)+" · EH = HG = "+w+" · ∠CHG = 90°");
}
