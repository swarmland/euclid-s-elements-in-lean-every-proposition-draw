const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

module.exports = (number, internal, statement) => testProposition(number, async page => {
  const [radiusO, radiusI, angle] = await page.getByRole("slider").all();
  async function check() {
    const [o, i, p, r, s] = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [read("O"), read("I"), read("P"),
        ...Array.from(svg.querySelectorAll("circle:not([id])"), c => +c.getAttribute("r"))];
    });
    const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} ≠ ${b}`);
    const distance = length(o, i);
    close(length(o, p), r);
    close(length(i, p), s);
    close(distance, internal ? r - s : r + s);
    const dx = i[0] - o[0], dy = i[1] - o[1];
    const mx = p[0] - o[0], my = p[1] - o[1];
    close(dx * my - dy * mx, 0);
    const parameter = (dx * mx + dy * my) / (dx * dx + dy * dy);
    assert.ok(internal ? parameter > 1 : 0 < parameter && parameter < 1);
    return {r, s, direction: Math.atan2(dy, dx)};
  }
  const initial = await check();
  await radiusO.press("End");
  await radiusI.press("Home");
  await angle.press("End");
  const updated = await check();
  assert.ok(updated.r > initial.r && updated.s < initial.s);
  assert.ok(initial.direction < 0 && updated.direction > 0);
}, {book: "III", statement});
