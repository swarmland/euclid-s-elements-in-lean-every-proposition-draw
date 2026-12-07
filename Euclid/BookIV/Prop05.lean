import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Circumcenter

namespace Euclid.BookIV

open Euclid.BookI Affine EuclideanGeometry

/-- Circumscribe a positive-radius circle through the vertices of a given triangle. -/
theorem prop05 (s : Triangle ℝ Plane) :
    ∃ o : Plane, ∃ r > (0 : ℝ), ∀ i, dist (s.points i) o = r :=
  ⟨s.circumcenter, s.circumradius, s.circumradius_pos, s.dist_circumcenter_eq_circumradius⟩

end Euclid.BookIV
