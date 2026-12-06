import Euclid.BookI.Prop27

namespace Euclid.BookI

open EuclideanGeometry

/-- Unsigned parallelogram area for two edge vectors in the Euclidean plane. -/
noncomputable def parallelogramArea (u v : Plane) : ℝ := |planeOrientation.areaForm u v|

/-- Ordinary unsigned triangle area. -/
noncomputable def triangleArea (a b c : Plane) : ℝ := parallelogramArea (b-a) (c-a) / 2

/-- I.34: for the parallelogram ACDB with diameter BC, both opposite
side and angle pairs agree and each triangular part has half the area. -/
theorem prop34 (a u v : Plane) :
    let b := a+u
    let c := a+v
    let d := a+u+v
    dist a b = dist c d ∧ dist a c = dist b d ∧
    ∠ b a c = ∠ c d b ∧ ∠ a b d = ∠ d c a ∧
    triangleArea a b c = parallelogramArea u v / 2 ∧
    triangleArea d c b = parallelogramArea u v / 2 := by
  dsimp only
  simp only [dist_eq_norm, EuclideanGeometry.angle, vsub_eq_sub, triangleArea,
    show a-(a+u) = -u by abel, show a-(a+v) = -v by abel,
    show a+v-(a+u+v) = -u by abel, show a+u-(a+u+v) = -v by abel,
    show a+u+v-(a+u) = v by abel, show a+u+v-(a+v) = u by abel,
    add_sub_cancel_left, InnerProductGeometry.angle_neg_neg, parallelogramArea, map_neg,
    LinearMap.neg_apply, neg_neg]
  simp [InnerProductGeometry.angle_neg_left, InnerProductGeometry.angle_neg_right]

end Euclid.BookI
