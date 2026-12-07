import Euclid.BookIII.Prop35
import Euclid.BookIII.Prop16

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric AffineMap Real
open scoped Affine Real RealInnerProductSpace

/-- Equality of the squared contact length to the exterior secant product implies tangency. -/
theorem prop37 {o p a b q : Plane} {r : ℝ}
    (ha : dist a o = r) (hb : dist b o = r) (hq : dist q o = r)
    (hout : r < dist p o) (hsec : Sbtw ℝ p a b)
    (heq : dist p a * dist p b = dist p q ^ 2) :
    (∀ t : ℝ, dist (q + t • (p - q)) o = r ↔ t = 0) := by
  have hpq : p ≠ q := by
    rintro rfl
    exact hout.ne hq.symm
  rw [external_secant_product ha hb hsec] at heq
  have hdist := ray_distance_sq o q (p - q) 1
  rw [one_smul, show q + (p - q) = p by abel, hq, ← dist_eq_norm] at hdist
  have hperp : ⟪q - o, p - q⟫ = 0 := by nlinarith only [hdist,heq]
  intro t
  constructor
  · intro h
    by_contra ht
    exact (tangent_ray_distance hq (sub_ne_zero.mpr hpq) ht hperp).ne h.symm
  · rintro rfl
    simpa using hq

end Euclid.BookIII
