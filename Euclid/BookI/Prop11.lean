import Euclid.BookI.Prop01
import Mathlib.Tactic.Linarith

namespace Euclid.BookI

/-- The two displacement vectors from O meet at a right angle when both
are nonzero and their Euclidean dot product vanishes. -/
noncomputable def dotAt (o p q : Point) : ℝ :=
  (p.1-o.1)*(q.1-o.1) + (p.2-o.2)*(q.2-o.2)

/-- I.11: erect a nonzero perpendicular at any point of the line AB. -/
theorem prop11 (a b c : Point) (hab : a ≠ b) (hc : determinant a b c = 0) :
    ∃ f : Point, f ≠ c ∧ ∀ p : Point, determinant a b p = 0 → p ≠ c → dotAt c f p = 0 := by
  let f : Point := (c.1 - (b.2-a.2), c.2 + (b.1-a.1))
  refine ⟨f, ?_, ?_⟩
  · intro he
    have hx := congrArg Prod.fst he
    have hy := congrArg Prod.snd he
    dsimp [f] at hx hy
    exact hab (Prod.ext (by linarith) (by linarith))
  · intro p hp _
    dsimp [dotAt, f]
    dsimp [determinant] at hc hp
    linear_combination hp - hc

end Euclid.BookI
