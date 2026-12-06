import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- The strict comparison of two bases is equivalent to comparison of their
included angles when the two positive arm lengths agree respectively. -/
theorem hinge_comparison (a b c d e f : Plane) (hb : b ≠ a) (hc : c ≠ a)
    (hab : dist b a = dist e d) (hac : dist c a = dist f d) :
    dist e f < dist b c ↔ ∠ e d f < ∠ b a c := by
  have first := law_cos b a c
  have second := law_cos e d f
  rw [← hab, ← hac] at second
  have hpos : 0 < 2 * dist b a * dist c a :=
    mul_pos (mul_pos (by norm_num) (dist_pos.mpr hb)) (dist_pos.mpr hc)
  have compare := Real.strictAntiOn_cos.lt_iff_gt
    (show ∠ b a c ∈ Set.Icc 0 Real.pi from ⟨angle_nonneg .., angle_le_pi ..⟩)
    (show ∠ e d f ∈ Set.Icc 0 Real.pi from ⟨angle_nonneg .., angle_le_pi ..⟩)
  rw [← compare]
  constructor
  · intro h
    apply (mul_lt_mul_iff_right₀ hpos).mp
    nlinarith [mul_self_lt_mul_self (dist_nonneg (x := e) (y := f)) h]
  · intro h
    have scaled := mul_lt_mul_of_pos_left h hpos
    by_contra! hle
    nlinarith [mul_self_le_mul_self (dist_nonneg (x := b) (y := c)) hle]

/-- I.24: the larger included angle has the larger base. -/
theorem prop24 (a b c d e f : Plane) (hb : b ≠ a) (hc : c ≠ a)
    (hab : dist b a = dist e d) (hac : dist c a = dist f d)
    (hangle : ∠ e d f < ∠ b a c) : dist e f < dist b c :=
  (hinge_comparison a b c d e f hb hc hab hac).mpr hangle

end Euclid.BookI
