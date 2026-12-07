import Euclid.BookI.Prop31
import Mathlib.Analysis.Normed.Module.Ray

namespace Euclid.BookI

open AffineSubspace
open scoped Affine

/-- I.33: matching endpoints of equal, equally directed parallel segments
gives equal connectors with parallel supporting lines. -/
theorem prop33_affine (a b c d : Plane) (hlen : dist b a = dist d c)
    (hdir : SameRay ℝ (b-a) (d-c)) :
    dist c a = dist d b ∧ line[ℝ,a,c] ∥ line[ℝ,b,d] := by
  have he := hdir.eq_of_norm_eq (by simpa only [dist_eq_norm] using hlen)
  have hc : c-a = d-b := by
    linear_combination (norm := abel) he
  refine ⟨by simp only [dist_eq_norm, hc], ?_⟩
  apply affineSpan_pair_parallel_iff_exists_unit_smul'.mpr
  exact ⟨1, by simpa only [one_smul, vsub_eq_sub, Units.val_one] using hc⟩

/-- I.33: on distinct parallel supports, equal equally directed segments
have equal connectors whose supporting lines have no common point. -/
theorem prop33 (a b c d : Plane) (hab : a ≠ b) (hc : c ∉ line[ℝ,a,b])
    (hlen : dist b a = dist d c) (hdir : SameRay ℝ (b-a) (d-c)) :
    dist c a = dist d b ∧ line[ℝ,a,c] ∥ line[ℝ,b,d] ∧
      ∀ p ∈ line[ℝ,a,c], p ∉ line[ℝ,b,d] := by
  obtain ⟨he,hp⟩ := prop33_affine a b c d hlen hdir
  refine ⟨he,hp,?_⟩
  intro p h₁ h₂
  have hs := (eq_iff_direction_eq_of_mem h₁ h₂).mpr hp.direction_eq
  have hb : b ∈ line[ℝ,a,c] := hs ▸ left_mem_affineSpan_pair ℝ b d
  have hl := affineSpan_pair_eq_of_mem_of_mem_of_ne (left_mem_affineSpan_pair ℝ a c) hb hab
  exact hc (hl ▸ right_mem_affineSpan_pair ℝ a c)

end Euclid.BookI
