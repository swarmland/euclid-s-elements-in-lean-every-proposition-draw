import Euclid.BookIII.Prop03
import Euclid.BookI.Prop27
import Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation

namespace Euclid.BookIII

open Euclid.BookI AffineSubspace
open scoped Affine RealInnerProductSpace Real

/-- III.4: distinct non-diameter chords cannot bisect each other. -/
theorem prop04 (o a b c d p : Plane) (hab : a ≠ b) (hcd : c ≠ d)
    (ha : dist o a = dist o b) (hc : dist o c = dist o d)
    (ho₁ : o ∉ line[ℝ,a,b]) (ho₂ : o ∉ line[ℝ,c,d])
    (hp₁ : p ∈ line[ℝ,a,b]) (hp₂ : p ∈ line[ℝ,c,d])
    (hl : line[ℝ,a,b] ≠ line[ℝ,c,d]) :
    ¬ (p = midpoint ℝ a b ∧ p = midpoint ℝ c d) := by
  rintro ⟨hmid₁,hmid₂⟩
  obtain ⟨hne₁, hiff₁⟩ := prop03 o a b p hab ha ho₁ hp₁
  obtain ⟨_, hiff₂⟩ := prop03 o c d p hcd hc ho₂ hp₂
  have hne : o-p ≠ 0 := sub_ne_zero.mpr hne₁.symm
  obtain ⟨t, ht⟩ := (planeOrientation.inner_eq_zero_iff_eq_zero_or_eq_smul_rotation_pi_div_two.mp
    (hiff₁.mp hmid₁)).resolve_left hne
  obtain ⟨s, hs⟩ := (planeOrientation.inner_eq_zero_iff_eq_zero_or_eq_smul_rotation_pi_div_two.mp
    (hiff₂.mp hmid₂)).resolve_left hne
  have ht0 : t ≠ 0 := by
    intro hz
    rw [hz, zero_smul] at ht
    exact (sub_ne_zero.mpr hab.symm) ht.symm
  have hs0 : s ≠ 0 := by
    intro hz
    rw [hz, zero_smul] at hs
    exact (sub_ne_zero.mpr hcd.symm) hs.symm
  have hpar : line[ℝ,a,b] ∥ line[ℝ,c,d] := by
    apply affineSpan_pair_parallel_iff_exists_unit_smul'.mpr
    refine ⟨Units.mk0 (s/t) (div_ne_zero hs0 ht0), ?_⟩
    change (s/t) • (b-a) = d-c
    rw [← ht, ← hs, smul_smul, div_mul_cancel₀ _ ht0]
  exact hl ((eq_iff_direction_eq_of_mem hp₁ hp₂).mpr hpar.direction_eq)

end Euclid.BookIII
