import {clear,line,point,region,report,sliders,values} from "./drawing.js";
const reflect=document.querySelector("#reflect");
reflect.addEventListener("change",draw);
sliders([["Target area",350,1800,1050],["Base length",35,72,52],["D along baseline",38,99,70]],draw);
function draw(){
  const [area,w,x]=values(),h=2*area/w,a=[5,-h],b=[0,0],c=[w,0],d=[x,reflect.checked?h:-h];
  clear([-15,-h-16,137,(reflect.checked?2*h:h)+34].join(" "));
  region([a,b,c]).setAttribute("fill-opacity",".55");
  const second=region([d,b,c]);second.setAttribute("fill","#e3ab80");second.setAttribute("fill-opacity",".4");
  line(a,d,"#ac5831");line(b,c);
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d}))point(name,p);
  report("Each area "+area+" · "+(reflect.checked?"Opposite sides, AD crosses the baseline":"Same side, AD is parallel to BC"));
}
