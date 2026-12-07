const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(8, async page => {
  const [offset, angle] = await page.getByRole("slider").all();
  async function check() {
    const [o, p, n, f, a, b, c, d, radius] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [...["O", "P", "N", "F", "A", "B", "C", "D"].map(read),
        +svg.querySelector("circle:not([id])").getAttribute("r")];
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const direction = point => [point[0] - p[0], point[1] - p[1]];
    const [av, bv] = [a, b].map(direction);
    const near = length(p, a), far = length(p, b);
    const power = length(o, p) ** 2 - radius ** 2;
    assert.ok(f[0] < o[0] && o[0] < n[0] && n[0] < p[0]);
    for (const q of [n, f, a, b, c, d]) close(length(o, q), radius);
    close(av[0] * bv[1] - av[1] * bv[0], 0);
    assert.ok(av[0] * bv[0] + av[1] * bv[1] > 0);
    close(a[0], c[0]);
    close(b[0], d[0]);
    close(a[1], -c[1]);
    close(b[1], -d[1]);
    assert.ok(a[1] < 0 && b[1] < 0 && c[1] > 0 && d[1] > 0);
    close(near, length(p, c));
    close(far, length(p, d));
    close(near * far, power);
    assert.ok(near ** 2 < power && power < far ** 2);
    assert.ok(length(p, n) < near && near < far && far < length(p, f));
    return {near, far, power};
  }
  const initial = await check();
  await angle.press("End");
  const towardTangent = await check();
  assert.ok(initial.near < towardTangent.near && towardTangent.far < initial.far);
  await angle.press("Home");
  const towardCenter = await check();
  assert.ok(towardCenter.near < initial.near && initial.far < towardCenter.far);
  await offset.press("End");
  assert.ok((await check()).power > initial.power);
}, {book: "III", statement: "If a point be taken outside a circle and from the point straight lines be drawn through to the circle, one of which is through the centre and the others are drawn at random, then, of the straight lines which fall on the concave circumference, that through the centre is greatest, while of the rest the nearer to that through the centre is always greater than the more remote, but, of the straight lines falling on the convex circumference, that between the point and the diameter is least, while of the rest the nearer to the least is always less than the more remote, and only two equal straight lines will fall on the circle from the point, one on each side of the least."})
  .catch(error => {console.error(error); process.exitCode = 1;});
