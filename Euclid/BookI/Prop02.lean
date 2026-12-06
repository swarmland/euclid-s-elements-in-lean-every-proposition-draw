import Euclid.BookI.Prop01
import Mathlib.Tactic.Linarith

namespace Euclid.BookI

/-- Extend the ray from D through P by t times the vector DP. -/
noncomputable def extendRay (d p : Point) (t : ℝ) : Point :=
  (p.1 + t * (p.1 - d.1), p.2 + t * (p.2 - d.2))

theorem length_extension (d p : Point) (t : ℝ) (ht : 0 ≤ t) :
    length p (extendRay d p t) = t * length p d := by
  unfold length extendRay
  dsimp
  calc
    _ = Real.sqrt (t^2 * ((d.1-p.1)^2 + (d.2-p.2)^2)) := by congr 1 <;> ring
    _ = _ := by rw [Real.sqrt_mul (sq_nonneg t), Real.sqrt_sq ht]

theorem length_pos (a b : Point) (h : a ≠ b) : 0 < length a b := by
  apply Real.sqrt_pos.2
  rcases ne_or_eq (b.1-a.1) 0 with hx | hx
  · positivity
  · have hy : b.2-a.2 ≠ 0 := by
      intro he
      exact h (Prod.ext (sub_eq_zero.mp hx).symm (sub_eq_zero.mp he).symm)
    positivity

/-- I.2: place a copy of BC at A. When A=B the original segment suffices.
Otherwise the two extensions of the equilateral triangle give equal remainders. -/
theorem prop02 (a b c : Point) (hbc : b ≠ c) :
    ∃ l : Point, length a l = length b c ∧ a ≠ l := by
  by_cases hab : a = b
  · subst a
    exact ⟨c, rfl, hbc⟩
  obtain ⟨d, had, hbd, _⟩ := prop01 a b hab
  have hs := length_pos a b hab
  have hr := length_pos b c hbc
  let t := length b c / length a b
  have ht : 0 ≤ t := div_nonneg hr.le hs.le
  let g := extendRay d b t
  let l := extendRay d a t
  have hbg : length b g = length b c := by
    rw [show length b g = t * length b d from length_extension d b t ht, hbd]
    exact div_mul_cancel₀ _ hs.ne'
  have hal : length a l = length b g := by
    rw [show length a l = t * length a d from length_extension d a t ht,
      show length b g = t * length b d from length_extension d b t ht, had, hbd]
  refine ⟨l, hal.trans hbg, ?_⟩
  intro he
  have hz : length a l = 0 := by rw [← he]; simp [length]
  linarith

end Euclid.BookI
