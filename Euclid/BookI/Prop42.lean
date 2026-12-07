import Euclid.BookI.Prop34

namespace Euclid.BookI

open InnerProductGeometry

/-- Construct the second edge on a prescribed ray for any positive area. -/
theorem realize_area_on_rays (u v : Plane) (target : ℝ)
    (ht : 0 < target) (hangle : 0 < parallelogramArea u v) :
    ∃ w : Plane, w ≠ 0 ∧ SameRay ℝ v w ∧ angle u w = angle u v ∧
      parallelogramArea u w = target := by
  let k := target / parallelogramArea u v
  have hk : 0 < k := div_pos ht hangle
  have hv : v ≠ 0 := by
    rintro rfl
    simp [parallelogramArea] at hangle
  refine ⟨k • v, smul_ne_zero hk.ne' hv, SameRay.sameRay_pos_smul_right v hk,
    angle_smul_right_of_pos u v hk, ?_⟩
  calc
    _ = k * parallelogramArea u v := by
      simp [parallelogramArea, smul_eq_mul, abs_mul, abs_of_pos hk]
    _ = _ := div_mul_cancel₀ target hangle.ne'

/-- I.42: construct a parallelogram on the given angle's rays with exactly
the area of the given triangle. -/
theorem prop42 (a b c u v : Plane) (ht : 0 < triangleArea a b c)
    (hangle : 0 < parallelogramArea u v) :
    ∃ w : Plane, w ≠ 0 ∧ SameRay ℝ v w ∧ angle u w = angle u v ∧
      parallelogramArea u w = triangleArea a b c :=
  realize_area_on_rays u v _ ht hangle

end Euclid.BookI
