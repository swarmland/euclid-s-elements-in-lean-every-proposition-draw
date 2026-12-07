import Euclid.BookI.Prop01
import Mathlib.Tactic.FieldSimp

namespace Euclid.BookI

/-- I.22: construct a genuine triangle from three given lengths. -/
theorem construct_triangle_of_lengths (u s v : ℝ) (hu : 0 < u) (hs : 0 < s) (hv : 0 < v)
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

private theorem strict_side_of_area {s u v : ℝ} (hu : 0 < u) (hv : 0 < v)
    (ha : 0 < 4*u^2*v^2 - (u^2+v^2-s^2)^2) : s < u+v := by
  by_contra! h
  have hsq := mul_self_le_mul_self (by positivity : 0 ≤ u+v) h
  have hbound : 2*u*v ≤ s^2-u^2-v^2 := by nlinarith only [hsq]
  have hbad := mul_self_le_mul_self (by positivity : 0 ≤ 2*u*v) hbound
  nlinarith only [ha,hbad]

/-- The three strict inequalities are also necessary for the positive-area
triangle in I.22, using the same coordinate lengths as the construction. -/
theorem triangle_lengths_satisfy_inequalities (f g k : Point)
    (hu : 0 < length f k) (hs : 0 < length f g) (hv : 0 < length g k)
    (ha : 0 < determinant f g k) :
    length f g < length f k + length g k ∧
      length g k < length f g + length f k ∧
      length f k < length f g + length g k := by
  have sq (p q : Point) : length p q ^ 2 = (q.1-p.1)^2 + (q.2-p.2)^2 :=
    Real.sq_sqrt (by positivity)
  have hp : 0 < 4 * determinant f g k ^ 2 := by positivity
  refine ⟨strict_side_of_area hu hv ?_, strict_side_of_area hs hu ?_,
    strict_side_of_area hs hv ?_⟩ <;>
    simp only [sq] <;> unfold determinant at hp <;> nlinarith only [hp]


/-- I.22: a positive-area triangle exists exactly when its three positive
side lengths satisfy the strict triangle inequalities. -/
theorem prop22 (u s v : ℝ) (hu : 0 < u) (hs : 0 < s) (hv : 0 < v) :
    (s < u+v ∧ v < s+u ∧ u < s+v) ↔
      ∃ f g k : Point, length f g = s ∧ length f k = u ∧ length g k = v ∧
        0 < determinant f g k := by
  constructor
  · rintro ⟨h₁,h₂,h₃⟩
    exact construct_triangle_of_lengths u s v hu hs hv h₁ h₂ h₃
  · rintro ⟨f,g,k,rfl,rfl,rfl,ha⟩
    exact triangle_lengths_satisfy_inequalities f g k hu hs hv ha

end Euclid.BookI
