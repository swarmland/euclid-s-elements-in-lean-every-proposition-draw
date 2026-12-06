import Euclid.BookI.Prop36

namespace Euclid.BookI

/-- I.38: the second base starts at b+s•u on the lower line and its apex
at a+t•u on the upper parallel. The signed base multiplier permits reversal. -/
theorem prop38 (a b u : Plane) (r s t : ℝ) (hu : u ≠ 0) (hlen : ‖r • u‖ = ‖u‖) :
    triangleArea (b+s • u) ((b+s • u)+r • u) (a+t • u) =
    triangleArea b (b+u) a := by
  have he : (a+t • u)-(b+s • u) = (a-b)+(t-s) • u := by rw [sub_smul]; abel
  simp only [triangleArea, add_sub_cancel_left, he, prop36 u (a-b) r (t-s) hu hlen]

end Euclid.BookI
