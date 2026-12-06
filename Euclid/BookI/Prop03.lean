import Euclid.BookI.Prop02

namespace Euclid.BookI

/-- I.3: E is strictly inside AB, and the part AE has the prescribed length PQ. -/
theorem prop03 (a b p q : Point) (hpq : p ≠ q) (hshort : length p q < length a b) :
    ∃ (e : Point) (t : ℝ), 0 < t ∧ t < 1 ∧
      e = (a.1 + t * (b.1-a.1), a.2 + t * (b.2-a.2)) ∧ length a e = length p q := by
  obtain ⟨d, hd, _⟩ := prop02 a p q hpq
  have hr : 0 < length a d := by rw [hd]; exact length_pos p q hpq
  have hs : 0 < length a b := lt_trans (length_pos p q hpq) hshort
  let t := length a d / length a b
  have ht : 0 < t := div_pos hr hs
  refine ⟨(a.1 + t * (b.1-a.1), a.2 + t * (b.2-a.2)), t, ht, ?_, rfl, ?_⟩
  · exact (div_lt_one hs).2 (hd.trans_lt hshort)
  · unfold length
    dsimp
    calc
      _ = Real.sqrt (t^2 * ((b.1-a.1)^2 + (b.2-a.2)^2)) := by congr 1 <;> ring
      _ = t * length a b := by rw [Real.sqrt_mul (sq_nonneg t), Real.sqrt_sq ht.le]; rfl
      _ = length p q := (div_mul_cancel₀ _ hs.ne').trans hd

end Euclid.BookI
