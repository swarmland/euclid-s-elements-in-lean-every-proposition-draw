import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- I.8: three matching sides give equal angles opposite the matching bases. -/
theorem prop08 (a b c d e f : Plane) (hab : dist a b = dist d e)
    (hac : dist a c = dist d f) (hbc : dist b c = dist e f) :
    ∠ b a c = ∠ e d f := by
  have h := side_side_side hab hbc (by simpa only [dist_comm c a, dist_comm f d] using hac)
  exact angle_eq_of_congruent h 1 0 2

end Euclid.BookI
