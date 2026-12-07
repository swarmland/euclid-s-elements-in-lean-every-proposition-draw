import Euclid.BookIII.Prop18
import Euclid.BookI.Prop27
import Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation

namespace Euclid.BookIII

open Euclid.BookI
open scoped Real RealInnerProductSpace

/-- Any perpendicular line through a point of tangency contains the circle's center. -/
theorem prop19 {o p v w : Plane} {r : ℝ} (hp : dist p o = r) (hv : v ≠ 0)
    (hw : w ≠ 0) (hnormal : ⟪v,w⟫ = 0)
    (hunique : ∀ t : ℝ, dist (p + t • v) o = r → t = 0) :
    ∃ t : ℝ, o = p + t • w := by
  have hvp : ⟪v,o-p⟫ = 0 := by
    rw [real_inner_comm, show o - p = -(p - o) by abel, inner_neg_left,
      prop18 hp hv hunique, neg_zero]
  obtain ⟨s, hs⟩ := (planeOrientation.inner_eq_zero_iff_eq_zero_or_eq_smul_rotation_pi_div_two.mp
    hnormal).resolve_left hv
  obtain ⟨t, ht⟩ := (planeOrientation.inner_eq_zero_iff_eq_zero_or_eq_smul_rotation_pi_div_two.mp
    hvp).resolve_left hv
  have hs₀ : s ≠ 0 := by
    intro h
    rw [h, zero_smul] at hs
    exact hw hs.symm
  have he : (t / s) • w = o - p := by rw [← hs, smul_smul, div_mul_cancel₀ _ hs₀, ht]
  refine ⟨t / s, ?_⟩
  rw [he]
  abel

end Euclid.BookIII
