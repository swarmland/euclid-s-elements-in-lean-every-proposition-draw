const svg = document.querySelector("svg");
const sliders = [];
for (const [name, value] of [["A x",-32],["A y",10],["B x",34],["B y",24],["P x",5],["P y",-17],["Q x",31],["Q y",-22]]) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  Object.assign(input, {type:"range", min:-50, max:50, value});
  label.append(name, input);
  document.querySelector("fieldset").append(label);
  sliders.push(input);
  input.addEventListener("input", draw);
}
function draw() {
  const [ax,ay,bx,by,px,py,qx,qy] = sliders.map(s => Number(s.value));
  const points = {A:[ax,ay], B:[bx,by], P:[px,py], Q:[qx,qy]};
  const s = Math.hypot(bx-ax, by-ay), r = Math.hypot(qx-px, qy-py);
  const valid = r > 0 && r < s;
  if (valid) {
    points.E = [ax+(bx-ax)*r/s, ay+(by-ay)*r/s];
    points.D = [ax+qx-px, ay+qy-py];
  }
  const bounds = Object.values(points);
  if (valid) bounds.push([ax-r,ay-r], [ax+r,ay+r]);
  const xs = bounds.map(p => p[0]), ys = bounds.map(p => -p[1]);
  const width = Math.max(...xs)-Math.min(...xs), height = Math.max(...ys)-Math.min(...ys);
  const pad = Math.max(3, .1*Math.max(width,height));
  svg.setAttribute("viewBox",[Math.min(...xs)-pad,Math.min(...ys)-pad,width+2*pad,height+2*pad].join(" "));
  svg.replaceChildren();
  function element(tag, attrs) {
    const node = document.createElementNS(svg.namespaceURI, tag);
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    svg.append(node);
    return node;
  }
  function line([x,y],[u,v],stroke,weight) {
    element("path",{d:'M'+x+' '+(-y)+' L'+u+' '+(-v),stroke,'stroke-width':weight});
  }
  if (valid) {
    element("circle",{cx:ax,cy:-ay,r,fill:"none",stroke:"#80a99a"});
    line(points.A,points.D,"#80a99a",1.5);
  }
  line(points.A,points.B,"#596563",2);
  line(points.P,points.Q,"#a55429",3);
  if (valid) line(points.A,points.E,"#285c4b",3);
  for (const [name,[x,y]] of Object.entries(points)) {
    element("circle",{id:"point-"+name,cx:x,cy:-y,r:pad*.13,fill:"#24372d"});
    const label = element("text",{x:x+pad*.16,y:-y-pad*.18});
    label.style.fontSize=pad*.6+"px";
    label.textContent=name;
  }
  let message;
  if (!r || !s) message="Choose two nonzero segments.";
  else if (r === s) message="The lengths are equal. The circle meets AB at B.";
  else if (s < r) message="PQ is longer than AB. Shorten PQ or lengthen AB.";
  else message="AE = PQ ≈ "+r.toFixed(2);
  document.querySelector("output").textContent=message;
}
draw();
