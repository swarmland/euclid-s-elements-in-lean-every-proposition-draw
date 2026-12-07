import {clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["K along AC (%)",8,92,36],["Shear",-36,36,15],["Height",28,78,54]],draw);
function draw(){
  const [percent,s,h]=values(),t=percent/100;
  const at=(i,j)=>[90*i+s*j,-h*j];
  const a=at(0,0),b=at(1,0),c=at(1,1),d=at(0,1),e=at(t,0),f=at(1,t),g=at(t,1),j=at(0,t),k=at(t,t);
  clear("-52 -96 198 118");
  region([a,b,c,d]).setAttribute("fill","#f6f3e9");
  region([e,b,f,k]);region([j,k,g,d]).setAttribute("fill","#efcfb1");
  line(a,c,"#ac5831");line(e,g);line(j,f);
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f,G:g,H:j,K:k}))point(name,p);
  report("Complement at B and complement at D each have area "+(90*h*t*(1-t)).toFixed(1));
}
