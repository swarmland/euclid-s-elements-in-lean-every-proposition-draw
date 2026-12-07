import Euclid.BookIII.Prop03

namespace Euclid.BookIII

open Euclid.BookI AffineSubspace
open scoped RealInnerProductSpace

/-- The chord's midpoint is the foot of the perpendicular from the center. -/
theorem chord_midpoint_perp {o a b : Plane} (ha : dist a o = dist b o) :
    ⟪o - midpoint ℝ a b, b - a⟫ = 0 := by
  have he : dist o a = dist o b := by simpa only [dist_comm o a, dist_comm o b] using ha
  exact mem_perpBisector_iff_inner_eq_zero.mp (mem_perpBisector_iff_dist_eq.mpr he)

/-- A chord length and its midpoint distance satisfy the radius identity. -/
theorem chord_midpoint_square (o a b : Plane) (r : ℝ)
    (ha : dist a o = r) (hb : dist b o = r) :
    4 * dist (midpoint ℝ a b) o ^ 2 + dist a b ^ 2 = 4 * r ^ 2 := by
  have hm : midpoint ℝ a b - o = (2 : ℝ)⁻¹ • ((a-o)+(b-o)) := by
    rw [midpoint_eq_smul_add, invOf_eq_inv]
    module
  have h := parallelogram_law_with_norm ℝ (a-o) (b-o)
  rw [show (a-o)-(b-o) = a-b by abel, ← dist_eq_norm, ← dist_eq_norm, ← dist_eq_norm,
    ha, hb] at h
  rw [dist_eq_norm, hm, norm_smul, Real.norm_eq_abs, abs_of_pos (by norm_num : 0 < (2 : ℝ)⁻¹)]
  nlinarith only [h]

/-- Equal chords are exactly those at the same perpendicular distance from the center. -/
theorem prop14 (o a b c d : Plane) (r : ℝ)
    (ha : dist a o = r) (hb : dist b o = r) (hc : dist c o = r) (hd : dist d o = r) :
    dist a b = dist c d ↔ dist (midpoint ℝ a b) o = dist (midpoint ℝ c d) o := by
  have h₁ := chord_midpoint_square o a b r ha hb
  have h₂ := chord_midpoint_square o c d r hc hd
  constructor
  · intro h
    rw [h] at h₁
    apply (sq_eq_sq₀ dist_nonneg dist_nonneg).mp
    linarith
  · intro h
    rw [h] at h₁
    apply (sq_eq_sq₀ dist_nonneg dist_nonneg).mp
    linarith

end Euclid.BookIII
