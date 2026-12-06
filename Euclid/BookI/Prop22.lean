import Euclid.BookI.Prop01
import Mathlib.Tactic.FieldSimp

namespace Euclid.BookI

/-- I.22: construct a genuine triangle from three given lengths. -/
theorem prop22 (u s v : ℝ) (hu : 0 < u) (hs : 0 < s) (hv : 0 < v)
    (h₁ : s < u+v) (h₂ : v < s+u) (h₃ : u < s+v) :
    ∃ f g k : Point, length f g = s ∧ length f k = u ∧ length g k = v ∧
      0 < determinant f g k := by
  let rad := (s+u+v)*(u+v-s)*(s+u-v)*(s+v-u)
  have hr : 0 < rad := by
    dsimp [rad]
    exact mul_pos (mul_pos (mul_pos (by positivity) (sub_pos.mpr h₁)) (sub_pos.mpr h₂)) (sub_pos.mpr h₃)
  have hy := Real.sq_sqrt hr.le
  let x := (s^2+u^2-v^2)/(2*s)
  let y := Real.sqrt rad/(2*s)
  have hk (w target : ℝ) (ht : 0 ≤ target) (h : w^2+y^2 = target^2) :
      Real.sqrt (w^2+y^2) = target := by rw [h, Real.sqrt_sq ht]
  refine ⟨(0,0),(s,0),(x,y), ?_, ?_, ?_, ?_⟩
  · simp [length, Real.sqrt_sq hs.le]
  · simp only [length, sub_zero]
    apply hk x u hu.le
    dsimp [x,y]
    field_simp
    dsimp [rad] at hy
    linear_combination hy
  · simp only [length, sub_zero]
    apply hk (x-s) v hv.le
    dsimp [x,y]
    field_simp
    dsimp [rad] at hy
    linear_combination hy
  · simp only [determinant, sub_zero, sub_self, zero_mul]
    exact mul_pos hs (div_pos (Real.sqrt_pos.2 hr) (by positivity))

end Euclid.BookI
