import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Angle.Unoriented.Basic

namespace Euclid.BookIII

open Euclid.BookI Metric Real
open scoped RealInnerProductSpace

/-- Squared distance from the center along an arbitrary ray. -/
theorem ray_distance_sq (o p v : Plane) (t : ℝ) :
    dist (p + t • v) o ^ 2 = dist p o ^ 2 + 2 * t * ⟪p - o, v⟫ + t ^ 2 * ‖v‖ ^ 2 := by
  rw [dist_eq_norm, show p + t • v - o = (p - o) + t • v by abel,
    norm_add_sq_real, real_inner_smul_right, norm_smul, Real.norm_eq_abs, mul_pow,
    sq_abs, ← dist_eq_norm]
  ring

/-- Every noncontact point on the perpendicular line is outside the circle. -/
theorem tangent_ray_distance {o p v : Plane} {r t : ℝ} (hp : dist p o = r)
    (hv : v ≠ 0) (ht : t ≠ 0) (hperp : ⟪p - o, v⟫ = 0) :
    r < dist (p + t • v) o := by
  have hr : 0 ≤ r := hp ▸ dist_nonneg
  apply (sq_lt_sq₀ hr dist_nonneg).mp
  rw [ray_distance_sq, hp, hperp, mul_zero, add_zero]
  exact lt_add_of_pos_right _ (mul_pos (sq_pos_of_ne_zero ht) (sq_pos_of_pos (norm_pos_iff.mpr hv)))

/-- Every inward ray is inside the circle on a positive initial interval. -/
theorem inward_ray {o p v : Plane} {r : ℝ} (hp : dist p o = r)
    (hv : ⟪p - o, v⟫ < 0) :
    ∃ ε : ℝ, 0 < ε ∧ ∀ t ∈ Set.Ioo 0 ε, dist (p + t • v) o < r := by
  have hr : 0 ≤ r := hp ▸ dist_nonneg
  have hv₀ : v ≠ 0 := by
    intro h
    rw [h, inner_zero_right] at hv
    exact lt_irrefl 0 hv
  have hn : 0 < ‖v‖ ^ 2 := sq_pos_of_pos (norm_pos_iff.mpr hv₀)
  let ε := -(2 * ⟪p - o, v⟫) / ‖v‖ ^ 2
  have hε : 0 < ε := div_pos (by linarith) hn
  refine ⟨ε, hε, fun t ht => ?_⟩
  have h := (lt_div_iff₀ hn).mp ht.2
  have hterm := mul_neg_of_pos_of_neg ht.1 (show t * ‖v‖ ^ 2 + 2 * ⟪p - o, v⟫ < 0 by linarith)
  apply (sq_lt_sq₀ dist_nonneg hr).mp
  rw [ray_distance_sq, hp]
  nlinarith only [hterm]

/-- A sufficiently short chord makes the two angle comparisons in III.16. -/
theorem semicircle_angles {o p v : Plane} {r α : ℝ} (hr : 0 < r) (hp : dist p o = r)
    (hv : ‖v‖ = 1) (hperp : ⟪p - o, v⟫ = 0) (hα : 0 < α ∧ α < π / 2) :
    ∃ q : Plane, dist q o = r ∧ q ≠ p ∧
      0 < InnerProductGeometry.angle v (q - p) ∧
      InnerProductGeometry.angle v (q - p) < α ∧
      α < InnerProductGeometry.angle (o - p) (q - p) := by
  let n := r⁻¹ • (p - o)
  have hn : ‖n‖ = 1 := by
    rw [show n = r⁻¹ • (p - o) from rfl, norm_smul, ← dist_eq_norm, hp, Real.norm_eq_abs,
      abs_of_pos (inv_pos.mpr hr), inv_mul_cancel₀ hr.ne']
  have hrn : p - o = r • n := by
    rw [show n = r⁻¹ • (p - o) from rfl, smul_smul, mul_inv_cancel₀ hr.ne', one_smul]
  have hnv : ⟪n, v⟫ = 0 := by
    rw [show n = r⁻¹ • (p - o) from rfl, real_inner_smul_left, hperp, mul_zero]
  have hvn : ⟪v, n⟫ = 0 := by simpa [real_inner_comm] using hnv
  let θ : ℝ := min (α / 2) ((π / 2 - α) / 2)
  have hθ : 0 < θ := lt_min (by linarith [hα.1]) (by linarith [hα.2])
  have hθα : θ < α := lt_of_le_of_lt (min_le_left _ _) (by linarith [hα.1])
  have hcomp : α < π / 2 - θ := by
    have h := min_le_right (α / 2) ((π / 2 - α) / 2)
    change θ ≤ (π / 2 - α) / 2 at h
    linarith [hα.2]
  have hθπ : θ < π / 2 := hθα.trans hα.2
  have hsin : 0 < sin θ := sin_pos_of_pos_of_lt_pi hθ (by linarith [pi_pos])
  let w := (cos θ) • v - (sin θ) • n
  have hww : ‖w‖ = 1 := by
    have hs : ‖w‖ ^ 2 = 1 ^ 2 := by
      rw [show w = cos θ • v - sin θ • n from rfl, norm_sub_sq_real,
        norm_smul, norm_smul, real_inner_smul_left, real_inner_smul_right,
        hvn, mul_zero, mul_zero, mul_zero, sub_zero, hv, hn, mul_one, mul_one,
        Real.norm_eq_abs, Real.norm_eq_abs, sq_abs, sq_abs]
      nlinarith only [sin_sq_add_cos_sq θ]
    exact (sq_eq_sq₀ (norm_nonneg w) zero_le_one).mp hs
  have hnw : ⟪n, w⟫ = -sin θ := by
    rw [show w = cos θ • v - sin θ • n from rfl, inner_sub_right,
      real_inner_smul_right, real_inner_smul_right, hnv, real_inner_self_eq_norm_sq, hn]
    ring
  have hvw : ⟪v, w⟫ = cos θ := by
    rw [show w = cos θ • v - sin θ • n from rfl, inner_sub_right,
      real_inner_smul_right, real_inner_smul_right, hvn, real_inner_self_eq_norm_sq, hv]
    ring
  let t := 2 * r * sin θ
  have ht : 0 < t := by dsimp [t]; positivity
  let q := p + t • w
  have hq : q - p = t • w := add_sub_cancel_left p (t • w)
  have hwne : w ≠ 0 := by intro h; rw [h, norm_zero] at hww; norm_num at hww
  refine ⟨q, ?_, ?_, ?_, ?_, ?_⟩
  · apply (sq_eq_sq₀ dist_nonneg hr.le).mp
    rw [show q = p + t • w from rfl, ray_distance_sq, hp, hrn, real_inner_smul_left,
      hnw, hww]
    dsimp [t]
    ring
  · intro h
    rw [h, sub_self] at hq
    exact (smul_ne_zero ht.ne' hwne) hq.symm
  · have h : InnerProductGeometry.angle v w = θ := by
      rw [InnerProductGeometry.angle, hvw, hv, hww, mul_one, div_one]
      exact arccos_cos hθ.le (by linarith [pi_pos])
    rw [hq, InnerProductGeometry.angle_smul_right_of_pos _ _ ht, h]
    exact hθ
  · rw [hq, InnerProductGeometry.angle_smul_right_of_pos _ _ ht,
      InnerProductGeometry.angle, hvw, hv, hww, mul_one, div_one,
      arccos_cos hθ.le (by linarith [pi_pos])]
    exact hθα
  · rw [show o - p = -(p - o) by abel, hrn, ← smul_neg, hq,
      InnerProductGeometry.angle_smul_right_of_pos _ _ ht,
      InnerProductGeometry.angle_smul_left_of_pos _ _ hr, InnerProductGeometry.angle,
      inner_neg_left, hnw, neg_neg, norm_neg, hn, hww, mul_one, div_one,
      ← cos_pi_div_two_sub, arccos_cos (by linarith) (by linarith [pi_pos])]
    exact hcomp

/-- At a diameter endpoint, the tangent stays outside, every inward ray enters the disk,
and every acute rectilineal angle lies strictly between the two limiting angles. -/
theorem prop16 (o p v : Plane) (r : ℝ) (hr : 0 < r) (hp : dist p o = r)
    (hv : ‖v‖ = 1) (hperp : ⟪p - o, v⟫ = 0) :
    (∀ t : ℝ, t ≠ 0 → r < dist (p + t • v) o) ∧
    (∀ w : Plane, ⟪p - o, w⟫ < 0 →
      ∃ ε : ℝ, 0 < ε ∧ ∀ t ∈ Set.Ioo 0 ε, dist (p + t • w) o < r) ∧
    (∀ α : ℝ, 0 < α → α < π / 2 →
      ∃ q : Plane, dist q o = r ∧ q ≠ p ∧
        0 < InnerProductGeometry.angle v (q - p) ∧
        InnerProductGeometry.angle v (q - p) < α ∧
        α < InnerProductGeometry.angle (o - p) (q - p)) := by
  have hv₀ : v ≠ 0 := by
    intro h
    rw [h, norm_zero] at hv
    norm_num at hv
  exact ⟨fun _ ht => tangent_ray_distance hp hv₀ ht hperp,
    fun _ h => inward_ray hp h, fun _ ha hα => semicircle_angles hr hp hv hperp ⟨ha, hα⟩⟩

end Euclid.BookIII
