import Euclid.BookI.Prop34

namespace Euclid.BookI

/-- I.43: K=A+t•(u+v) on diagonal AC. The off-diagonal regions have
edge coefficients (1-t,t) and (t,1-t) in the directions u,v. -/
theorem prop43 (u v : Plane) (t : ℝ) :
    parallelogramArea ((1-t) • u) (t • v) =
      parallelogramArea (t • u) ((1-t) • v) := by
  simp only [parallelogramArea, map_smul, LinearMap.smul_apply, smul_eq_mul]
  rw [mul_left_comm]

end Euclid.BookI
