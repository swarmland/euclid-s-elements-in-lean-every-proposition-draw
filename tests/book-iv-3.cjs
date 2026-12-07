const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");

const statement = "About a given circle to circumscribe a triangle equiangular with a given triangle.";
const sub = ([x, y], [u, v]) => [x - u, y - v];
const dot = ([x, y], [u, v]) => x * u + y * v;
const norm = v => Math.hypot(...v);
const cosine = (p, q, r) => {
  const u = sub(p, q), v = sub(r, q);
  return dot(u, v) / (norm(u) * norm(v));
};

testProposition(3, async page => {
  const check = async (radius) => {
    const coords = await page.evaluate(() => [..."ABCDEFOPQR"].map(name => {
      const p = document.getElementById("point-" + name);
      return [p.cx.baseVal.value, p.cy.baseVal.value];
    }));
    const [a, b, c, d, e, f, o, p, q, r] = coords;
    const given = [a, b, c], result = [d, e, f], contacts = [p, q, r];
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3, k = (i + 2) % 3;
      assert.ok(Math.abs(cosine(given[j], given[i], given[k]) -
        cosine(result[j], result[i], result[k])) < 0.00001);
      const outward = sub(contacts[i], o);
      assert.ok(Math.abs(norm(outward) - radius) < 0.0001);
      const side = sub(result[j], result[i]);
      assert.ok(Math.abs(dot(outward, side)) / norm(side) < 0.0001);
      const along = sub(contacts[i], result[i]);
      const fraction = dot(along, side) / dot(side, side);
      assert.ok(Math.abs(along[0] * side[1] - along[1] * side[0]) / norm(side) < 0.0001);
      assert.ok(fraction > 0 && fraction < 1);
    }
    return cosine(a, c, b);
  };
  const setRange = async (name, value) => {
    await page.getByRole("slider", {name}).evaluate((slider, setting) => {
      slider.value = setting;
      slider.dispatchEvent(new Event("input"));
    }, value);
  };
  await check(34);
  await setRange("Apex position", 70);
  await setRange("Apex height", 48);
  await setRange("Circle radius", 40);
  assert.ok(Math.abs(await check(40)) < 0.00001);
  await setRange("Apex position", 105);
  await setRange("Apex height", 106);
  await setRange("Circle radius", 26);
  assert.ok(await check(26) > 0.5);
  assert.equal(await page.getByRole("link", {name: "Heath’s translation"}).getAttribute("href"),
    "https://www.claymath.org/library/historical/euclid/files/elem.4.3.html");
}, {book: "IV", previousPage: "book-iv/2.html", statement})
  .catch(error => { console.error(error); process.exitCode = 1; });
