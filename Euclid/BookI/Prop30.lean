import Euclid.BookI.Prop04

namespace Euclid.BookI

open AffineSubspace
open scoped Affine

/-- I.30: distinct straight lines parallel to a common straight line
are parallel to each other and share no point. -/
theorem prop30 (a b c d e f : Plane)
    (h₁ : line[ℝ,a,b] ∥ line[ℝ,e,f]) (h₂ : line[ℝ,c,d] ∥ line[ℝ,e,f])
    (hne : line[ℝ,a,b] ≠ line[ℝ,c,d]) :
    line[ℝ,a,b] ∥ line[ℝ,c,d] ∧ ∀ p ∈ line[ℝ,a,b], p ∉ line[ℝ,c,d] := by
  have hp := h₁.trans h₂.symm
  refine ⟨hp, fun p hab hcd => hne ?_⟩
  exact (eq_iff_direction_eq_of_mem hab hcd).mpr hp.direction_eq

end Euclid.BookI
