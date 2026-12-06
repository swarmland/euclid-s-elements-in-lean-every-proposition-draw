import Euclid.BookI.Prop48

namespace Euclid.BookII
open Euclid.BookI AffineMap

/-- II.11: divide AB at C so that AB times CB equals the square on AC. -/
theorem prop11 (a b : Plane) (hab : a ≠ b) :
    ∃ c, Sbtw ℝ a c b ∧ dist a b * dist c b = dist a c ^ 2 := by
  let t := (Real.sqrt 5 - 1) / 2
  have hs := Real.sq_sqrt (by norm_num : (0:ℝ) ≤ 5)
  have hp := Real.sqrt_nonneg 5
  have ht : 0 < t := by dsimp [t]; nlinarith
  have hu : t < 1 := by dsimp [t]; nlinarith
  have he : 1-t = t^2 := by dsimp [t]; nlinarith
  refine ⟨lineMap a b t, sbtw_lineMap_iff.mpr ⟨hab, ht, hu⟩, ?_⟩
  rw [dist_lineMap_right, dist_left_lineMap, Real.norm_eq_abs, Real.norm_eq_abs,
      abs_of_pos (sub_pos.mpr hu), abs_of_pos ht, he]
  ring
end Euclid.BookII
