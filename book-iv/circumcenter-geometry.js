export function circumcenterFromHorizontalBase([ax, ay], [bx], [apexX, apexY]) {
  const midX = (ax + bx) / 2;
  const halfBase = (bx - ax) / 2;
  const height = ay - apexY;
  const offsetY = (halfBase ** 2 - (apexX - midX) ** 2 - height ** 2) / (2 * height);
  return [midX, ay + offsetY];
}
