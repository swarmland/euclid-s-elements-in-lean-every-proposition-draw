import Euclid.BookI.Prop04
import Mathlib.Analysis.Convex.StrictConvexBetween
import Mathlib.Analysis.InnerProductSpace.Convex
import Mathlib.Analysis.Normed.Affine.Convex

namespace Euclid.BookIII

open Euclid.BookI Metric

/-- The common point of two circles with disjoint interiors lies strictly between their centers. -/
theorem prop12 (a b p : Plane) (r s : ℝ) (hr : 0 < r) (hs : 0 < s)
    (hdisjoint : Disjoint (ball a r) (ball b s))
    (hpa : dist p a = r) (hpb : dist p b = s) :
    Sbtw ℝ a p b := by
  have hrs : 0 < r + s := add_pos hr hs
  have hlower : r + s ≤ dist a b := by
    by_contra! h
    let t := r / (r + s)
    have ht : 0 < t := div_pos hr hrs
    have ht₁ : t < 1 := (div_lt_one hrs).2 (by linarith)
    have ht' : 1 - t = s / (r + s) := by
      dsimp [t]
      field_simp
      ring
    let q := AffineMap.lineMap a b t
    have hqa : dist q a < r := by
      rw [show q = AffineMap.lineMap a b t from rfl, dist_comm (AffineMap.lineMap a b t) a, dist_left_lineMap, Real.norm_eq_abs,
        abs_of_pos ht]
      calc
        t * dist a b < t * (r + s) := mul_lt_mul_of_pos_left h ht
        _ = r := div_mul_cancel₀ _ hrs.ne'
    have hqb : dist q b < s := by
      rw [show q = AffineMap.lineMap a b t from rfl, dist_lineMap_right, Real.norm_eq_abs,
        abs_of_pos (sub_pos.mpr ht₁)]
      calc
        (1 - t) * dist a b < (1 - t) * (r + s) := mul_lt_mul_of_pos_left h (sub_pos.mpr ht₁)
        _ = s := by rw [ht', div_mul_cancel₀ _ hrs.ne']
    exact Set.disjoint_left.mp hdisjoint (mem_ball.mpr hqa) (mem_ball.mpr hqb)
  have htri := dist_triangle a p b
  rw [dist_comm a p, hpa, hpb] at htri
  have heq : dist a p + dist p b = dist a b := by
    rw [dist_comm a p, hpa, hpb]
    exact hlower.antisymm htri
  exact ⟨dist_add_dist_eq_iff.mp heq, dist_pos.mp (hpa ▸ hr), dist_pos.mp (hpb ▸ hs)⟩

end Euclid.BookIII
