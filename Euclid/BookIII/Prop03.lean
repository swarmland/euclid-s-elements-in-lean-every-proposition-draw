import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.PerpBisector

namespace Euclid.BookIII

open Euclid.BookI AffineMap AffineSubspace
open scoped Affine RealInnerProductSpace

/-- III.3: a center line bisects a non-diameter chord exactly when it is perpendicular. -/
theorem prop03 (o a b f : Plane) (hab : a ≠ b) (hr : dist o a = dist o b)
    (ho : o ∉ line[ℝ,a,b]) (hf : f ∈ line[ℝ,a,b]) :
    f ≠ o ∧ (f = midpoint ℝ a b ↔ ⟪o-f,b-a⟫ = 0) := by
  have hm : midpoint ℝ a b ∈ line[ℝ,a,b] := lineMap_mem_affineSpan_pair _ _ _
  have hc : ⟪o-midpoint ℝ a b,b-a⟫ = 0 :=
    mem_perpBisector_iff_inner_eq_zero.mp (mem_perpBisector_iff_dist_eq.mpr hr)
  refine ⟨fun h => ho (h ▸ hf), ⟨fun h => h.symm ▸ hc, ?_⟩⟩
  intro h
  have hd : f -ᵥ midpoint ℝ a b ∈ vectorSpan ℝ ({a,b} : Set Plane) :=
    by simpa only [direction_affineSpan] using vsub_mem_direction hf hm
  obtain ⟨t, ht⟩ := mem_vectorSpan_pair_rev.mp hd
  change t • (b-a) = f-midpoint ℝ a b at ht
  have horth : ⟪f-midpoint ℝ a b,b-a⟫ = 0 := by
    rw [show f-midpoint ℝ a b = (o-midpoint ℝ a b)-(o-f) by abel,
      inner_sub_left, hc, h, sub_self]
  rw [← ht, real_inner_smul_left, real_inner_self_eq_norm_sq] at horth
  have hn : ‖b-a‖ ≠ 0 := norm_ne_zero_iff.mpr (sub_ne_zero.mpr hab.symm)
  have hz : t = 0 := (mul_eq_zero.mp horth).resolve_right (pow_ne_zero _ hn)
  rw [hz,zero_smul] at ht
  exact sub_eq_zero.mp ht.symm

end Euclid.BookIII
