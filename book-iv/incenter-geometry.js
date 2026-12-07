export function distance([x, y], [u, v]) {
  return Math.hypot(x - u, y - v);
}

export function triangleIncenter(vertices) {
  const [a, b, c] = vertices;
  const sides = [distance(b, c), distance(c, a), distance(a, b)];
  const perimeter = sides.reduce((sum, length) => sum + length, 0);
  return [0, 1].map(axis =>
    vertices.reduce((sum, p, i) => sum + p[axis] * sides[i], 0) / perimeter);
}

export function perpendicularFoot([x, y], [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay;
  const t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
  return [ax + t * dx, ay + t * dy];
}
