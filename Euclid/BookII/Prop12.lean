import Euclid.BookII.Prop11

namespace Euclid.BookII
open Euclid.BookI AffineMap EuclideanGeometry
open scoped Real RealInnerProductSpace

/-- Signed affine coordinate of the perpendicular foot on the oriented base BC. -/
noncomputable def footParam (a b c : Plane) : ℝ :=
  ⟪a-b,c-b⟫ / ‖c-b‖^2

theorem foot_facts (a b c : Plane) (hbc : b ≠ c) :
    let t := footParam a b c
    ⟪a-lineMap b c t,c-b⟫ = 0 ∧
    dist a c ^ 2 = dist a b ^ 2 + dist b c ^ 2 - 2 * (t * dist b c) * dist b c := by
  dsimp only
  have hn : ‖c-b‖ ≠ 0 := norm_ne_zero_iff.mpr (sub_ne_zero.mpr hbc.symm)
  have h : footParam a b c * ‖c-b‖^2 = ⟪a-b,c-b⟫ :=
    div_mul_cancel₀ _ (pow_ne_zero _ hn)
  constructor
  · rw [lineMap_apply_module', show a-(footParam a b c • (c-b)+b) =
        (a-b)-footParam a b c • (c-b) by abel, inner_sub_left, real_inner_smul_left,
        real_inner_self_eq_norm_sq, h, sub_self]
  · rw [dist_comm b c, dist_eq_norm, dist_eq_norm, dist_eq_norm,
        show a-c = (a-b)-(c-b) by abel, norm_sub_sq_real]
    linarith only [h]

/-- II.12: the external perpendicular foot and the excess in the opposite square. -/
theorem prop12 (a b c : Plane) (hbc : b ≠ c) (ho : π/2 < ∠ a b c) :
    ∃ t : ℝ, t < 0 ∧
      let f := lineMap b c t
      ⟪a-f,c-b⟫ = 0 ∧
      dist a c ^ 2 = dist a b ^ 2 + dist b c ^ 2 + 2 * dist b c * dist b f := by
  have hi : ⟪a-b,c-b⟫ < 0 := by
    by_contra! hn
    apply ho.not_ge
    exact Real.arccos_le_pi_div_two.mpr (div_nonneg hn (mul_nonneg (norm_nonneg _) (norm_nonneg _)))
  have ht : footParam a b c < 0 := div_neg_of_neg_of_pos hi
    (sq_pos_of_pos (norm_pos_iff.mpr (sub_ne_zero.mpr hbc.symm)))
  obtain ⟨hp,he⟩ := foot_facts a b c hbc
  refine ⟨_,ht,hp,?_⟩
  rw [dist_left_lineMap,Real.norm_eq_abs,abs_of_neg ht,he]
  ring
end Euclid.BookII
