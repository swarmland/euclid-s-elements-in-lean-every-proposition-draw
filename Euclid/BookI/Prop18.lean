import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- I.18: the larger side of a triangle subtends the larger angle. -/
theorem prop18 (a b c : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane))
    (hs : dist a b < dist a c) : ∠ a c b < ∠ a b c :=
  (angle_lt_iff_dist_lt h).mpr hs

end Euclid.BookI
