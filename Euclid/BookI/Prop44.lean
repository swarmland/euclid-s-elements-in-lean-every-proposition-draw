import Euclid.BookI.Prop39
import Euclid.BookI.Prop42

namespace Euclid.BookI

open EuclideanGeometry

/-- Apply a given positive area to the fixed segment AB at a separately
given rectilineal angle DCE. The returned point completes the adjacent edge. -/
theorem apply_area_to_segment (a b c d e : Plane) (target : ℝ)
    (hab : a ≠ b) (hc : ¬Collinear ℝ ({d,c,e} : Set Plane)) (ht : 0 < target) :
    ∃ p : Plane, p ≠ a ∧ ∠ b a p = ∠ d c e ∧
      parallelogramArea (b-a) (p-a) = target := by
  obtain ⟨g,hg,ha⟩ := prop23 a b c d e hab hc
  let u := b-a
  let v := g-a
  have hu : u ≠ 0 := sub_ne_zero.mpr hab.symm
  have hv : v ≠ 0 := sub_ne_zero.mpr hg
  change InnerProductGeometry.angle u v = ∠ d c e at ha
  have pos : 0 < parallelogramArea u v := by
    apply abs_pos.mpr
    intro hz
    obtain ⟨k,hk⟩ := multiple_of_area_zero u v hu hz
    rcases lt_trichotomy k 0 with h | h | h
    · rw [hk, InnerProductGeometry.angle_smul_right_of_neg _ _ h,
        InnerProductGeometry.angle_self_neg_of_nonzero hu] at ha
      exact (angle_lt_pi_of_not_collinear hc).ne ha.symm
    · exact hv (by rw [hk,h,zero_smul])
    · rw [hk, InnerProductGeometry.angle_smul_right_of_pos _ _ h,
        InnerProductGeometry.angle_self hu] at ha
      exact (angle_pos_of_not_collinear hc).ne ha
  obtain ⟨w,hw,_,hang,harea⟩ := realize_area_on_rays u v target ht pos
  refine ⟨w+a, by simpa using hw, ?_, by simpa [u] using harea⟩
  change InnerProductGeometry.angle u ((w+a)-a) = ∠ d c e
  rw [add_sub_cancel_right,hang,ha]

/-- I.44: apply the area of the given triangle to AB in angle DCE. -/
theorem prop44 (a b c d e x y z : Plane) (hab : a ≠ b)
    (hc : ¬Collinear ℝ ({d,c,e} : Set Plane)) (ht : 0 < triangleArea x y z) :
    ∃ p : Plane, p ≠ a ∧ ∠ b a p = ∠ d c e ∧
      parallelogramArea (b-a) (p-a) = triangleArea x y z :=
  apply_area_to_segment a b c d e _ hab hc ht

end Euclid.BookI
