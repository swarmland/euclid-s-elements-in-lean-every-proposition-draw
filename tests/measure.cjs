exports.length=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
exports.angle=(p,v,q)=>{
  const x=p[0]-v[0],y=p[1]-v[1],u=q[0]-v[0],w=q[1]-v[1];
  return Math.acos(Math.max(-1,Math.min(1,(x*u+y*w)/(Math.hypot(x,y)*Math.hypot(u,w)))))*180/Math.PI;
};
