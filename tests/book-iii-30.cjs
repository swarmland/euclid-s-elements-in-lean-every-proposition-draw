const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(30, async page => {
  const selection = page.getByRole("combobox", {name: "Arc to bisect"});
  const [radius, chord] = await page.getByRole("slider").all();
  async function check(major) {
    const {points: [o, a, m, b], arcs: [am, mb], r} = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return {points: ["O", "A", "M", "B"].map(read),
        arcs: ["first", "second"].map(name => svg.querySelector("#arc-" + name).getTotalLength()),
        r: +svg.querySelector("circle:not([id])").getAttribute("r")};
    });
    const close = (a, b, tolerance = 1e-7) => assert.ok(Math.abs(a - b) < tolerance, `${a} ≠ ${b}`);
    const radialAngle = p => Math.atan2(p[1] - o[1], p[0] - o[0]);
    const sweep = (p, q) => (radialAngle(q) - radialAngle(p) + 2 * Math.PI) % (2 * Math.PI);
    for (const q of [a, m, b]) close(length(o, q), r);
    const entire = sweep(a, b), first = sweep(a, m), second = sweep(m, b);
    assert.ok(major ? entire > Math.PI : entire < Math.PI);
    close(first, entire / 2);
    close(second, entire / 2);
    close(am, mb, 0.06);
    close(am, r * first, 0.2);
    close(mb, r * second, 0.2);
    return {entire, r};
  }

  const initial = await check(false);
  await radius.press("End");
  await chord.press("Home");
  const moved = await check(false);
  assert.ok(moved.r > initial.r && moved.entire < initial.entire);
  await selection.selectOption("major");
  await check(true);
}, {book: "III", statement: "To bisect a given circumference."})
  .catch(error => {console.error(error);process.exitCode = 1;});
