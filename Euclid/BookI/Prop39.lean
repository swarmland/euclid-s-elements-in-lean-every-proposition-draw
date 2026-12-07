import Euclid.BookI.Prop37

namespace Euclid.BookI

open scoped RealInnerProductSpace

/-- A vanishing area form detects parallel vectors in the plane. -/
theorem multiple_of_area_zero (u v : Plane) (hu : u ≠ 0)
    (hz : planeOrientation.areaForm u v = 0) : ∃ k : ℝ, v = k • u := by
  by_cases h : 0 ≤ ⟪u,v⟫
  · have ray := (planeOrientation.nonneg_inner_and_areaForm_eq_zero_iff_sameRay u v).mp ⟨h,hz⟩
    obtain ⟨k,_,hk⟩ := ray.exists_nonneg_left hu
    exact ⟨k,hk.symm⟩
  · have ray := (planeOrientation.nonneg_inner_and_areaForm_eq_zero_iff_sameRay u (-v)).mp
          ⟨by simpa using (neg_nonneg.mpr (le_of_not_ge h)), by simp [hz]⟩
    obtain ⟨k,_,hk⟩ := ray.exists_nonneg_left hu
    exact ⟨-k, by rw [neg_smul,hk,neg_neg]⟩

/-- I.39: equal-area apexes on the same side of BC lie on a parallel to BC. -/
theorem prop39 (a b c d : Plane) (hu : c-b ≠ 0)
    (he : triangleArea b c a = triangleArea b c d)
    (hs : 0 < planeOrientation.areaForm (c-b) (a-b) * planeOrientation.areaForm (c-b) (d-b)) :
    ∃ k : ℝ, d-a = k • (c-b) := by
  let w := planeOrientation.areaForm (c-b)
  have h : |w (a-b)| = |w (d-b)| := by
    change |w (a-b)| / 2 = |w (d-b)| / 2 at he
    linarith
  have same : w (a-b) = w (d-b) := by
    rcases abs_eq_abs.mp h with h | h
    · exact h
    · change 0 < w (a-b) * w (d-b) at hs
      rw [h] at hs
      nlinarith [sq_nonneg (w (d-b))]
  apply multiple_of_area_zero _ _ hu
  change w (d-a) = 0
  rw [show d-a = (d-b)-(a-b) by abel, map_sub, same, sub_self]

end Euclid.BookI
