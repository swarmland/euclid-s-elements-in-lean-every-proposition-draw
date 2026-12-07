import Euclid.BookIII.Prop07

namespace Euclid.BookIV

open Euclid.BookI Euclid.BookIII Real
open scoped RealInnerProductSpace

/-- Fit a copy of a given nondegenerate segment into a circle, including the diameter case. -/
theorem prop01 {o a b : Plane} {r : ℝ} (hr : 0 < r) (hab : a ≠ b)
    (hlen : dist a b ≤ 2 * r) :
    ∃ x y : Plane, x ≠ y ∧ dist x o = r ∧ dist y o = r ∧ dist x y = dist a b := by
  let h := dist a b / 2
  have hh : 0 < h := half_pos (dist_pos.mpr hab)
  have hle : h ≤ r := by dsimp [h]; linarith
  have hrad : 0 ≤ r ^ 2 - h ^ 2 :=
    sub_nonneg.mpr ((sq_le_sq₀ hh.le hr.le).mpr hle)
  let k := sqrt (r ^ 2 - h ^ 2)
  obtain ⟨u, hu⟩ := exists_norm_eq Plane (zero_le_one : 0 ≤ (1 : ℝ))
  let v := planeOrientation.rightAngleRotation u
  have hv : ‖v‖ = 1 := (planeOrientation.rightAngleRotation.norm_map u).trans hu
  have huv : ⟪u, v⟫ = 0 := by
    rw [real_inner_comm]
    exact planeOrientation.inner_rightAngleRotation_self u
  let endpoint (t : ℝ) := o + (t • u + k • v)
  have hboundary (t : ℝ) (ht : t ^ 2 = h ^ 2) : dist (endpoint t) o = r := by
    apply (sq_eq_sq₀ dist_nonneg hr.le).mp
    rw [dist_eq_norm, show endpoint t - o = t • u + k • v by exact add_sub_cancel_left o _,
      norm_add_sq_real, norm_smul, norm_smul, real_inner_smul_left, real_inner_smul_right,
      huv, hu, hv, mul_one, mul_one, Real.norm_eq_abs, Real.norm_eq_abs, sq_abs, sq_abs, ht,
      show k ^ 2 = r ^ 2 - h ^ 2 from sq_sqrt hrad]
    ring
  have hwidth : dist (endpoint h) (endpoint (-h)) = dist a b := by
    have hd : endpoint h - endpoint (-h) = (2 * h) • u := by
      dsimp [endpoint]
      rw [two_mul, add_smul, neg_smul]
      abel
    rw [dist_eq_norm, hd, norm_smul, hu, mul_one, Real.norm_eq_abs,
      abs_of_nonneg (by positivity : 0 ≤ 2 * h)]
    dsimp [h]
    ring
  exact ⟨endpoint h, endpoint (-h), dist_pos.mp (hwidth ▸ dist_pos.mpr hab),
    hboundary h rfl, hboundary (-h) (neg_sq h), hwidth⟩

end Euclid.BookIV
