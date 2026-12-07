const svg = document.querySelector("svg");
const controls = [];
export function sliders(specs, redraw) {
  for (const [name,min,max,value] of specs) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    Object.assign(input, {type:"range",min,max,value});
    label.append(name,input);
    document.querySelector("fieldset").append(label);
    controls.push(input);
    input.addEventListener("input", redraw);
  }
  redraw();
}
export const values = () => controls.map(input => Number(input.value));
export function clear(viewBox) {
  svg.replaceChildren();
  svg.setAttribute("viewBox",viewBox);
}
function element(tag,attrs) {
  const node = document.createElementNS(svg.namespaceURI,tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  svg.append(node);
  return node;
}
export function line(a,b,stroke="#365b50",width=2) {
  return element("path",{d:"M"+a+" L"+b,stroke,"stroke-width":width,fill:"none"});
}
export function region(points) {
  return element("path",{d:"M"+points.join(" L")+" Z",fill:"#e5eee6",stroke:"#365b50","stroke-width":2});
}
export function point(name,[x,y],offset=[4,-4]) {
  element("circle",{id:"point-"+name,cx:x,cy:y,r:2,fill:"#2e483d"});
  element("text",{x:x+offset[0],y:y+offset[1],style:"font-size:10px"}).textContent=name;
}
export function arc(vertex,p,q,radius,color) {
  const start=Math.atan2(p[1]-vertex[1],p[0]-vertex[0]);
  const end=Math.atan2(q[1]-vertex[1],q[0]-vertex[0]);
  const sweep=Math.atan2(Math.sin(end-start),Math.cos(end-start));
  const samples=Array.from({length:25},(_,i)=>{
    const a=start+sweep*i/24;
    return [vertex[0]+radius*Math.cos(a),vertex[1]+radius*Math.sin(a)];
  });
  element("path",{d:"M"+samples.join(" L"),stroke:color,"stroke-width":2,fill:"none"});
}
export function report(text) {
  document.querySelector("output").textContent=text;
}
export function circle([x,y],radius) {
  element("circle",{cx:x,cy:y,r:radius,fill:"none",stroke:"#80a99a"});
}
export function angleDegrees(p,vertex,q) {
  const x=p[0]-vertex[0], y=p[1]-vertex[1];
  const u=q[0]-vertex[0], v=q[1]-vertex[1];
  return Math.atan2(Math.abs(x*v-y*u),x*u+y*v)*180/Math.PI;
}
