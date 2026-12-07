import Euclid.BookIII.Prop08
import Mathlib.Analysis.Convex.Between

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric AffineMap Real
open scoped Affine Real RealInnerProductSpace

private theorem ray_endpoint_parameter {p a b : Plane} (h : Sbtw ℝ p a b) :
    ∃ t : ℝ, 1 < t ∧ b = p + t • (a - p) := by
  obtain ⟨t, ht, he⟩ := (sbtw_iff_left_ne_and_right_mem_image_Ioi.mp h).2
  refine ⟨t, ht, ?_⟩
  simpa [lineMap_apply, add_comm] using he.symm

private theorem signed_secant_product {o p a b : Plane} {r t : ℝ}
    (ha : dist a o = r) (hb : dist b o = r)
    (ht : t ≠ 1) (he : b = p + t • (a - p)) :
    dist b p = |t| * dist a p ∧
      t * dist a p ^ 2 = dist p o ^ 2 - r ^ 2 := by
  refine ⟨?_,?_⟩
  · rw [he, dist_eq_norm, add_sub_cancel_left, norm_smul, Real.norm_eq_abs, ← dist_eq_norm]
  · have hroot := (secant_parameter (s := t) ha).1 (by rw [← he]; exact hb)
    exact sub_eq_zero.mp ((mul_eq_zero.mp hroot).resolve_left (sub_ne_zero.mpr ht))

/-- Both ray contacts around an interior point give the same circle power in absolute value. -/
theorem inner_chord_product {o a p b : Plane} {r : ℝ}
    (ha : dist a o = r) (hb : dist b o = r) (h : Sbtw ℝ a p b) :
    dist p a * dist p b = r ^ 2 - dist p o ^ 2 := by
  obtain ⟨s, hs, he⟩ := ray_endpoint_parameter h
  let t := 1 - s
  have ht : t < 0 := sub_neg.mpr hs
  have hb' : b = p + t • (a - p) := by
    rw [he]
    dsimp [t]
    module
  obtain ⟨hd, hp⟩ := signed_secant_product ha hb (by linarith) hb'
  rw [dist_comm p a, dist_comm p b, hd, abs_of_neg ht]
  nlinarith only [hp]

/-- Intersecting chords have equal products of their two portions. -/
theorem prop35 {o p a b c d : Plane} {r : ℝ}
    (ha : dist a o = r) (hb : dist b o = r) (hc : dist c o = r) (hd : dist d o = r)
    (hab : Sbtw ℝ a p b) (hcd : Sbtw ℝ c p d) :
    dist p a * dist p b = dist p c * dist p d :=
  (inner_chord_product ha hb hab).trans (inner_chord_product hc hd hcd).symm

/-- The product of the two contact lengths from a single exterior ray is the circle power. -/
theorem external_secant_product {o p a b : Plane} {r : ℝ}
    (ha : dist a o = r) (hb : dist b o = r) (h : Sbtw ℝ p a b) :
    dist p a * dist p b = dist p o ^ 2 - r ^ 2 := by
  obtain ⟨t, ht, he⟩ := ray_endpoint_parameter h
  obtain ⟨hd, hp⟩ := signed_secant_product ha hb (ne_of_gt ht) he
  rw [dist_comm p a, dist_comm p b, hd, abs_of_pos (zero_lt_one.trans ht)]
  nlinarith only [hp]

end Euclid.BookIII
