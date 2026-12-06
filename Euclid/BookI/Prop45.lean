import Euclid.BookI.Prop42
import Mathlib.Data.List.Rotate

namespace Euclid.BookI

/-- Unsigned shoelace area of a simple rectilineal boundary listed in cyclic
order. Rotating the list pairs the last vertex with the first. -/
noncomputable def polygonArea (vertices : List Plane) : ℝ :=
  |(vertices.zipWith (fun p q => planeOrientation.areaForm p q) (vertices.rotateLeft 1)).sum| / 2

/-- I.45: a parallelogram on the given angle’s rays with the area of an
arbitrary positive-area rectilineal figure. -/
theorem prop45 (vertices : List Plane) (u v : Plane) (ht : 0 < polygonArea vertices)
    (hangle : 0 < parallelogramArea u v) :
    ∃ w : Plane, w ≠ 0 ∧ SameRay ℝ v w ∧
      InnerProductGeometry.angle u w = InnerProductGeometry.angle u v ∧
      parallelogramArea u w = polygonArea vertices :=
  realize_area_on_rays u v _ ht hangle

end Euclid.BookI
