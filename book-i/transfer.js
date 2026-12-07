const svg = document.querySelector("svg");
const fields = [];
for (const [name, value] of [["A x",-25], ["A y",0], ["B x",8], ["B y",12], ["C x",33], ["C y",0]]) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  Object.assign(input, {type:"range", min:-50, max:50, value});
  label.append(name, input);
  document.querySelector("fieldset").append(label);
  fields.push(input);
  input.addEventListener("input", draw);
}
function draw() {
  const [ax, ay, bx, by, cx, cy] = fields.map(field => Number(field.value));
  const a = [ax, ay], b = [bx, by], c = [cx, cy];
  const dx = bx-ax, dy = by-ay, s = Math.hypot(dx, dy);
  const r = Math.hypot(cx-bx, cy-by);
  let points = {A:a, B:b, C:c};
  const circles = [];
  const segments = [];
  if (s && r) {
    const d = [(ax+bx-Math.sqrt(3)*dy)/2, (ay+by+Math.sqrt(3)*dx)/2];
    const extend = p => p.map((v, i) => v + r*(v-d[i])/s);
    points = {...points, D:d, G:extend(b), L:extend(a)};
    circles.push([b,r], [d,s+r]);
    segments.push([d,points.G], [d,points.L], [a,b]);
  } else if (r) {
    points.L = c;
  }
  const bounds = [...Object.values(points)];
  for (const [[x,y],rad] of circles) bounds.push([x-rad,y-rad],[x+rad,y+rad]);
  const xs = bounds.map(p=>p[0]), ys = bounds.map(p=>-p[1]);
  const width = Math.max(...xs)-Math.min(...xs), height = Math.max(...ys)-Math.min(...ys);
  const pad = Math.max(2,.08*Math.max(width,height));
  svg.setAttribute("viewBox",[Math.min(...xs)-pad,Math.min(...ys)-pad,width+2*pad,height+2*pad].join(" "));
  svg.replaceChildren();
  function element(tag,attrs) {
    const node = document.createElementNS(svg.namespaceURI,tag);
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    svg.append(node);
    return node;
  }
  function line([x,y],[u,v],color,weight) {
    element("path",{d:'M'+x+' '+(-y)+' L'+u+' '+(-v),stroke:color,'stroke-width':weight});
  }
  for (const [[x,y],radius] of circles) element("circle",{cx:x,cy:-y,r:radius,fill:"none",stroke:"#80a99a"});
  for (const [p,q] of segments) line(p,q,"#666e68",1.5);
  if (r) {line(b,c,"#a55429",3);line(a,points.L,"#285c4b",3);}
  for (const [name,[x,y]] of Object.entries(points)) {
    element("circle",{id:'point-'+name,cx:x,cy:-y,r:pad*.13,fill:"#24372d"});
    const text=element("text",{x:x+pad*.18,y:-y-pad*.17});
    text.style.fontSize=pad*.6+"px";
    text.textContent=name;
  }
  document.querySelector("output").textContent = !r ? "B and C coincide. Choose a nonzero source segment."
    : !s ? "A coincides with B. The original segment BC serves as AL."
    : "AL = BC ≈ "+r.toFixed(2);
}
draw();
