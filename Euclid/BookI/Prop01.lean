import Mathlib.Data.Real.Sqrt
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Positivity

namespace Euclid.BookI

abbrev Point := ℝ × ℝ

noncomputable def length (a b : Point) : ℝ :=
  Real.sqrt ((b.1 - a.1)^2 + (b.2 - a.2)^2)

/-- Twice the signed area of the triangle. -/
noncomputable def determinant (a b c : Point) : ℝ :=
  (b.1 - a.1) * (c.2 - a.2) - (b.2 - a.2) * (c.1 - a.1)

/-- I.1: construct an equilateral triangle on any given nonzero segment. -/
theorem prop01 (a b : Point) (hab : a ≠ b) :
    ∃ c : Point, length a c = length a b ∧ length b c = length a b ∧
      0 < determinant a b c := by
  let x := b.1 - a.1
  let y := b.2 - a.2
  let s := Real.sqrt 3
  have hs : s^2 = 3 := Real.sq_sqrt (by norm_num)
  have hpos : 0 < x^2 + y^2 := by
    rcases ne_or_eq x 0 with hx | hx
    · positivity
    · have hy : y ≠ 0 := by
        intro h
        exact hab (Prod.ext (sub_eq_zero.mp hx).symm (sub_eq_zero.mp h).symm)
      positivity
  refine ⟨(a.1 + (x - s*y)/2, a.2 + (y + s*x)/2), ?_, ?_, ?_⟩
  · unfold length
    congr 1
    dsimp [x, y] at *
    linear_combination ((b.1-a.1)^2 + (b.2-a.2)^2)/4 * hs
  · unfold length
    congr 1
    dsimp [x, y] at *
    linear_combination ((b.1-a.1)^2 + (b.2-a.2)^2)/4 * hs
  · have heq : determinant a b (a.1 + (x - s*y)/2, a.2 + (y + s*x)/2) =
        s * (x^2 + y^2)/2 := by
      dsimp [determinant, x, y]
      ring
    rw [heq]
    have : 0 < s := Real.sqrt_pos.2 (by norm_num)
    positivity

end Euclid.BookI
