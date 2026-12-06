// Fan triangulation relative to the first vertex, independent of the diagram's shoelace sum.
exports.area=(...p)=>{
  let doubled=0;
  for(let i=1;i+1<p.length;i++)
    doubled+=(p[i][0]-p[0][0])*(p[i+1][1]-p[0][1])-(p[i][1]-p[0][1])*(p[i+1][0]-p[0][0]);
  return Math.abs(doubled)/2;
};
