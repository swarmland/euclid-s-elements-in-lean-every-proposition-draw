import Euclid.BookI.Prop34

namespace Euclid.BookI

/-- I.35: both parallelograms use the same base vector; their opposite
corners differ by a multiple of that base along the opposite parallel. -/
theorem prop35 (base side : Plane) (k : ℝ) :
    parallelogramArea base (side+k • base) = parallelogramArea base side := by
  simp [parallelogramArea, map_add, map_smul, planeOrientation.areaForm_apply_self]

end Euclid.BookI
