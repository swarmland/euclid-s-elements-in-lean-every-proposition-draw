# Book I verification

Reviewed proof tree: `6a089e21bae17f93606295118e0b00d816de1b71` on `swarm/book-i-48`. The report commit adds documentation. The check used a fresh HTTPS clone, Lean 4.26.0, the committed Lake manifest and cached dependency packages. No Euclid compilation products were copied into the clone.

**No custom axioms and no Euclid-axiom system were introduced.** These are proofs in a real Cartesian model of Euclidean geometry using mathlib. The constructions establish existence in that model. This is different from deriving the propositions in order using only Euclid’s postulates, or certifying a straightedge-and-compass program.

## Reproduce

Run in Bash with Elan installed. The cache step obtains dependency compilation products. The build checks the project from its normal entry point.

```bash
set -eu
git clone --branch swarm/book-i-48 https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw.git euclid-audit
cd euclid-audit
git checkout --detach 6a089e21bae17f93606295118e0b00d816de1b71
lake exe cache get
lake build
# Search the entire tracked text tree, including documentation, tests and workflows.
# Status 1 means zero matches. A grep error fails this check.
for pattern in '(^|[^[:alnum:]_])(sorr[y]|admi[t])([^[:alnum:]_]|$)' ; do
  if git grep -nIE "$pattern" -- .; then exit 1; else test "$?" = 1; fi
done
if git grep -nE '^[[:space:]]*(private[[:space:]]+)?(axiom|axioms|constant)[[:space:]]' -- '*.lean'; then
  exit 1
else
  test "$?" = 1
fi
{
  echo 'import Euclid'
  for n in $(seq 1 48); do printf '#print axioms Euclid.BookI.prop%02d\n' "$n"; done
  echo '#print axioms Euclid.BookI.prop33_affine'
  echo '#print axioms Euclid.BookI.construct_triangle_of_lengths'
  echo '#print axioms Euclid.BookI.polygonArea_fan'
  echo '#print axioms Euclid.BookI.polygonArea_eq_triangle_fan'
} | lake env lean --stdin > axioms.log
cat axioms.log
python3 - <<'PYTHON'
from pathlib import Path
names = [f'prop{i:02d}' for i in range(1, 49)]
names += ['prop33_affine', 'construct_triangle_of_lengths',
          'polygonArea_fan', 'polygonArea_eq_triangle_fan']
expected = [f"'Euclid.BookI.{n}' depends on axioms: [propext, Classical.choice, Quot.sound]" for n in names]
assert Path('axioms.log').read_text().splitlines() == expected
PYTHON
```

The text search covers the tracked repository. Downloaded dependencies, Git metadata and generated build products are outside that corpus. The kernel dependency inspection follows imported constants transitively, including mathlib.

## Observed results

The fresh build exited 0 with `Build completed successfully (2462 jobs).` Both tracked-tree searches exited 1 with zero matches. The kernel command exited 0 and reported the following for every numbered theorem.

```text
'Euclid.BookI.prop01' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop02' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop03' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop04' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop05' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop06' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop07' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop08' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop09' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop10' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop11' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop12' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop13' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop14' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop15' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop16' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop17' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop18' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop19' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop20' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop21' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop22' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop23' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop24' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop25' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop26' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop27' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop28' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop29' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop30' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop31' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop32' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop33' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop34' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop35' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop36' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop37' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop38' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop39' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop40' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop41' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop42' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop43' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop44' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop45' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop46' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop47' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop48' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop33_affine' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.construct_triangle_of_lengths' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.polygonArea_fan' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.polygonArea_eq_triangle_fan' depends on axioms: [propext, Classical.choice, Quot.sound]
```

## Statement review

The table compares the exported theorem signature with the Heath enunciation on the corresponding reader page. Point names can be permuted. “Area” means unsigned metric area. For construction propositions the table describes the witness required by the type.

| I | What the Lean statement requires or proves |
|---:|---|
| 1 | For every nonzero AB, a third point gives all three equal lengths and positive oriented area. |
| 2 | For any start A and nonzero segment BC, AL has length BC. |
| 3 | Strictly between the endpoints of the longer segment, the cut point gives exactly the shorter length. |
| 4 | Two sides and their included angle imply triangle congruence, the third side equality and both remaining angle equalities. |
| 5 | Equal legs imply equal base angles and equal exterior angles for every pair of strict extensions. |
| 6 | Equal angles in a noncollinear triangle imply equality of their opposite sides. |
| 7 | Equal distances from both base endpoints identify the apex uniquely on the same open side. |
| 8 | All three corresponding side equalities imply equality of the angle contained by the selected pair. |
| 9 | Both subangles formed by the constructed ray are half the given angle. |
| 10 | The midpoint witness lies strictly between the endpoints and is equidistant from them. |
| 11 | Through any point on the given line there is a nonzero direction perpendicular to every nonzero direction on that line. |
| 12 | The foot belongs to the given line; the segment from the external point makes a right angle with it. |
| 13 | The adjacent angles sum to π, and each is π/2 when equal. |
| 14 | Opposite-side adjacent rays making a sum of π form a straight line through the vertex. |
| 15 | Strict intersection gives both vertical-angle equalities. |
| 16 | The exterior angle at a strictly extended side exceeds each of the two remote angles. |
| 17 | All three choices of interior angle pair have sum below π. |
| 18 | A strict side inequality implies the corresponding strict opposite-angle inequality. |
| 19 | The opposite-angle inequality implies the strict side inequality. |
| 20 | All three strict triangle inequalities hold for a noncollinear triangle. |
| 21 | An interior point on a segment from B to the open opposite edge yields both the shorter two-leg path and the larger included angle. The incidence witness encodes strict interior. |
| 22 | For three prescribed positive lengths, all three strict inequalities hold if and only if three points realize those lengths with positive signed triangle area. The forward direction constructs the vertices. The converse proves each inequality in the same coordinate metric. |
| 23 | On the specified ray AB a second nonzero ray makes the given angle. |
| 24 | For matching arms, a larger included angle implies a larger base. |
| 25 | For matching arms, a larger base implies a larger included angle. |
| 26 | Either the included side or either opposite side may be given. The theorem yields all three side equalities and the remaining angle. |
| 27 | Equal alternate angles imply nonintersection over **all real** line parameters. Turn signs select the alternate rays. |
| 28 | Either the corresponding-angle equality or the same-side supplementary condition implies full-line nonintersection. |
| 29 | From full-line nonintersection and the alternate-side condition, obtains both angle equalities and the supplementary sum. |
| 30 | Distinct lines parallel to a common line are parallel and share no point. Distinctness is explicit because affine parallelism allows coincident lines. |
| 31 | Constructs a distinct second point on a parallel through the external point and proves nonintersection. |
| 32 | Both the exterior-angle sum and the sum of all three interior angles are explicit. |
| 33 | For nonzero AB and C outside its support, equal segment length and same-ray direction imply equal connectors, affine parallelism, and the explicit exclusion of every common point of AC and BD. The auxiliary metric lemma also handles coincident supports. |
| 34 | For the general parallelogram generated by two edge vectors, gives both opposite side pairs, both opposite angle pairs and both halves of the area along BC. |
| 35 | Arbitrary real shear preserves area on a common base, encoding any upper side on the opposite parallel. |
| 36 | Equal base norms and a shared strip give equal areas, including reversed base enumeration. Base origins are suppressed by translation invariance. |
| 37 | Two apexes displaced along a parallel give equal triangle areas on the same base. |
| 38 | Allows distinct base origins, equal base lengths in either orientation, and distinct apexes on the upper parallel. |
| 39 | Equal areas and a common-side sign condition imply the apex displacement is a multiple of the common base. This also covers coincident apexes. |
| 40 | The same conclusion holds for equal, separately positioned bases on the common baseline. |
| 41 | The parallelogram is twice the triangle area for any apex displacement along the upper parallel. |
| 42 | On the prescribed rays a nonzero second edge retains the angle and makes the target triangle area. Its two edge vectors determine the parallelogram. |
| 43 | The two off-diagonal complements have equal area. The diagonal division is parameterized by the same fraction in both edge directions. |
| 44 | The given segment stays fixed; the adjacent vertex realizes both a separately prescribed angle and the triangle’s area. |
| 45 | The witness realizes the prescribed angle and the unsigned shoelace area of a finite cyclic boundary. The geometric interpretation assumes a simple polygon in boundary order. The checked fan lemmas identify this area with an oriented triangle sum about any center. For consistently oriented wedges, it is the sum of ordinary unsigned Book I triangle areas. Equivalence with a measure of the enclosed set for every simple polygon remains outside the proof. |
| 46 | Constructs two vertices, certifies three further side lengths against AB, all four right angles, and area AB². |
| 47 | The right-angle hypothesis yields equality of the hypotenuse square area with the sum of the leg-square areas, using the square-area definition from I.46. |
| 48 | Conversely, equality of those square areas implies that the included angle is π/2. |
