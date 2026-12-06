import Euclid.BookI.Prop30

namespace Euclid.BookI

open AffineSubspace
open scoped Affine

/-- I.31: translate the nonzero segment BC to A to construct a parallel. -/
theorem prop31 (a b c : Plane) (hbc : b ≠ c) (ha : a ∉ line[ℝ,b,c]) :
    ∃ q : Plane, q ≠ a ∧ line[ℝ,a,q] ∥ line[ℝ,b,c] ∧
    ∀ p ∈ line[ℝ,a,q], p ∉ line[ℝ,b,c] := by
  let q := (c-b)+a
  have hq : q ≠ a := by simpa [q] using sub_ne_zero.mpr hbc.symm
  have hp : line[ℝ,a,q] ∥ line[ℝ,b,c] := by
    apply affineSpan_pair_parallel_iff_exists_unit_smul'.mpr
    exact ⟨1, by simp [q, vsub_eq_sub]⟩
  refine ⟨q,hq,hp,?_⟩
  intro p hp₁ hp₂
  have he := (eq_iff_direction_eq_of_mem hp₁ hp₂).mpr hp.direction_eq
  exact ha (he ▸ left_mem_affineSpan_pair ℝ a q)

end Euclid.BookI
