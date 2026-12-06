import {clear,line,point,region,report,sliders,values} from "../book-i/drawing.js";
export function altitude(exterior){
  sliders([["Base BC",50,85,70],["Distance BF",12,35,20],["Altitude above base",44,78,60]],()=>{
    const [base,offset,height]=values(), x=exterior?-offset:offset;
    const b=[0,0],c=[base,0],f=[x,0],a=[x,-height];
    clear([-offset-16,-height-15,base+offset+36,height+36].join(" "));
    region([a,b,c]);line(a,f,"#a05a32",1);line(f,b,"#a05a32",1);
    line([x,-4],[x+4,-4]);line([x+4,-4],[x+4,0]);
    point("A",a);point("B",b,[-5,11]);point("C",c,[2,11]);point("F",f,[1,11]);
    const opposite=(base-x)**2+height**2,adjacent=x*x+height**2+base*base;
    report("AC² = "+opposite+"; AB² + BC² = "+adjacent+"; 2 × BC × BF = "+2*base*offset);
  });
}
