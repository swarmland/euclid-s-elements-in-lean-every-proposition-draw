import Euclid.BookIII.Prop35
import Euclid.BookIII.Prop18

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric AffineMap Real
open scoped Affine Real RealInnerProductSpace

/-- The exterior secant product is the squared tangent length. -/
theorem prop36 {o p a b q : Plane} {r : ℝ}
    (ha : dist a o = r) (hb : dist b o = r) (hq : dist q o = r)
    (hout : r < dist p o) (hsec : Sbtw ℝ p a b)
    (htangent : ∀ t : ℝ, dist (q + t • (p - q)) o = r → t = 0) :
    dist p a * dist p b = dist p q ^ 2 := by
  have hpq : p ≠ q := by
    rintro rfl
    exact hout.ne hq.symm
  have hperp := prop18 hq (sub_ne_zero.mpr hpq) htangent
  have hdist := ray_distance_sq o q (p - q) 1
  rw [one_smul, show q + (p - q) = p by abel, hq, hperp, ← dist_eq_norm] at hdist
  rw [external_secant_product ha hb hsec]
  nlinarith only [hdist]

end Euclid.BookIII
