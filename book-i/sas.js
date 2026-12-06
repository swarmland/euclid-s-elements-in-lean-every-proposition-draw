const svg = document.querySelector("svg");
svg.setAttribute("viewBox", "0 0 400 250");
const controls = [];
for (const [name, min, max, value] of [
  ["AB and DE", 25, 75, 62], ["AC and DF", 25, 75, 53], ["Angle A and D", 15, 165, 65]
]) {
  const label = document.createElement("label");
  const slider = document.createElement("input");
  Object.assign(slider, {type:"range", min, max, value});
  label.append(name, slider);
  document.querySelector("fieldset").append(label);
  controls.push(slider);
  slider.addEventListener("input", draw);
}
document.querySelector("#reflect").addEventListener("change", draw);
function draw() {
  const [ab, ac, degrees] = controls.map(input => Number(input.value));
  const angle = degrees*Math.PI/180;
  svg.replaceChildren();
  function element(tag, attrs) {
    const node = document.createElementNS(svg.namespaceURI, tag);
    for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    svg.append(node);
    return node;
  }
  function triangle(names, origin, rotation, sign) {
    function point(radius, theta) {
      return [origin[0]+radius*Math.cos(rotation+sign*theta), origin[1]-radius*Math.sin(rotation+sign*theta)];
    }
    const vertices = [origin, point(ab,0), point(ac,angle)];
    element("path",{d:"M"+vertices.join(" L")+" Z",fill:"#e5eee6",stroke:"#365b50","stroke-width":2});
    const arc = Array.from({length:25},(_,i)=>point(11,i*angle/24));
    element("path",{d:"M"+arc.join(" L"),stroke:"#ac5831",fill:"none","stroke-width":2});
    vertices.forEach(([x,y],i)=>{
      element("circle",{id:"point-"+names[i],cx:x,cy:y,r:2,fill:"#2e483d"});
      element("text",{x:x+3,y:y-4,style:"font-size:10px"}).textContent=names[i];
    });
    return vertices;
  }
  const [,b,c] = triangle("ABC",[91,129],0,1);
  triangle("DEF",[290,130],.3,document.getElementById("reflect").checked ? -1 : 1);
  document.querySelector("output").textContent = "∠A = ∠D = "+degrees+"° · BC = EF ≈ "+Math.hypot(b[0]-c[0],b[1]-c[1]).toFixed(2);
}
draw();
