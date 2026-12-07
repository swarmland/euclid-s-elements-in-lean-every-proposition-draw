import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry NormedSpace
open scoped RealInnerProductSpace
local notation "ang" => InnerProductGeometry.angle

/-- I.9: the sum of unit directions lies on the internal bisector. -/
theorem prop09 (b a c : Plane) (htri : ¬Collinear ℝ ({b,a,c} : Set Plane)) :
    ∃ f : Plane, f ≠ a ∧ ∠ b a f = (∠ b a c)/2 ∧ ∠ f a c = (∠ b a c)/2 := by
  let x := normalize (b-a)
  let y := normalize (c-a)
  have hx : ‖x‖ = 1 := norm_normalize_eq_one_iff.mpr (sub_ne_zero.mpr (ne₁₂_of_not_collinear htri))
  have hy : ‖y‖ = 1 := norm_normalize_eq_one_iff.mpr (sub_ne_zero.mpr (ne₂₃_of_not_collinear htri).symm)
  have hy0 : y ≠ 0 := by intro h; simp [h] at hy
  have hangle : ang x y = ∠ b a c := by simp [x,y,EuclideanGeometry.angle]
  have hsum := InnerProductGeometry.angle_eq_angle_add_add_angle_add x hy0
  have heq : ang x (x+y) = ang y (x+y) := by
    simp only [InnerProductGeometry.angle, inner_add_right, real_inner_self_eq_norm_sq,
      hx, hy, real_inner_comm y x]
    ring_nf
  have hnonzero : x+y ≠ 0 := by
    intro h
    have hneg : x = -y := eq_neg_of_add_eq_zero_left h
    have hp := InnerProductGeometry.angle_neg_self_of_nonzero hy0
    exact (angle_ne_pi_of_not_collinear htri) (hangle.symm.trans (hneg ▸ hp))
  refine ⟨(x+y)+a, ?_, ?_, ?_⟩
  · simpa using hnonzero
  · have hh : ang x (x+y) = ang x y / 2 := by linarith
    simpa [EuclideanGeometry.angle, x, y, vsub_eq_sub] using hh
  · have hh : ang y (x+y) = ang x y / 2 := by linarith
    rw [EuclideanGeometry.angle_comm]
    simpa [EuclideanGeometry.angle, x, y, vsub_eq_sub] using hh

end Euclid.BookI
