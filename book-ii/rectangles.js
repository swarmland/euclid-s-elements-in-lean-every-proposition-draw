const svg=document.querySelector("#diagram");
const ns="http://www.w3.org/2000/svg";
export function element(tag,attrs){
  const node=document.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  svg.append(node);return node;
}
export function rectangle(x,y,width,height,fill){
  return element("rect",{x,y,width,height,fill,stroke:"#365b50","stroke-width":1});
}
export function label(x,y,text){
  const node=element("text",{x,y,"text-anchor":"middle"});node.textContent=text;
}
