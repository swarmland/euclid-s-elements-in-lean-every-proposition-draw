import Euclid.BookIII.Prop14

namespace Euclid.BookIII

open Euclid.BookI

/-- The diameter is longest and chord lengths decrease strictly with midpoint distance. -/
theorem prop15 (o a b c d : Plane) (r : ℝ)
    (ha : dist a o = r) (hb : dist b o = r) (hc : dist c o = r) (hd : dist d o = r) :
    dist a b ≤ 2 * r ∧ (dist a b = 2 * r ↔ midpoint ℝ a b = o) ∧
    (dist (midpoint ℝ a b) o < dist (midpoint ℝ c d) o ↔ dist c d < dist a b) := by
  have h₁ := chord_midpoint_square o a b r ha hb
  have h₂ := chord_midpoint_square o c d r hc hd
  have hr : 0 ≤ r := ha ▸ dist_nonneg
  have hr₂ : 0 ≤ 2 * r := by positivity
  refine ⟨?_,?_,?_⟩
  · apply (sq_le_sq₀ dist_nonneg hr₂).mp
    nlinarith only [h₁, sq_nonneg (dist (midpoint ℝ a b) o)]
  · constructor
    · intro h
      rw [h] at h₁
      have hz : dist (midpoint ℝ a b) o ^ 2 = 0 := by nlinarith only [h₁]
      exact dist_eq_zero.mp (eq_zero_of_pow_eq_zero hz)
    · intro h
      rw [h, dist_self] at h₁
      apply (sq_eq_sq₀ dist_nonneg hr₂).mp
      nlinarith only [h₁]
  · constructor
    · intro h
      have hs := (sq_lt_sq₀ dist_nonneg dist_nonneg).mpr h
      apply (sq_lt_sq₀ dist_nonneg dist_nonneg).mp
      linarith
    · intro h
      have hs := (sq_lt_sq₀ dist_nonneg dist_nonneg).mpr h
      apply (sq_lt_sq₀ dist_nonneg dist_nonneg).mp
      linarith

end Euclid.BookIII
