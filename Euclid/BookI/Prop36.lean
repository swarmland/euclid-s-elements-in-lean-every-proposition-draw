import Euclid.BookI.Prop35

namespace Euclid.BookI

/-- I.36: equal bases on one line, with the opposite sides on its parallel.
The scalar r permits either orientation; k permits all horizontal shears. -/
theorem prop36 (u v : Plane) (r k : ℝ) (hu : u ≠ 0) (hlen : ‖r • u‖ = ‖u‖) :
    parallelogramArea (r • u) (v+k • u) = parallelogramArea u v := by
  have hr : |r| = 1 := by
    rw [norm_smul, Real.norm_eq_abs] at hlen
    exact (mul_eq_mul_right_iff.mp (hlen.trans (one_mul ‖u‖).symm)).resolve_right (norm_ne_zero_iff.mpr hu)
  calc
    _ = |r| * parallelogramArea u (v+k • u) := by
      simp [parallelogramArea, map_smul, smul_eq_mul, abs_mul]
    _ = _ := by rw [hr, one_mul, prop35]

end Euclid.BookI
