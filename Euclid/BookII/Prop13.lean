import Euclid.BookII.Prop12

namespace Euclid.BookII
open Euclid.BookI EuclideanGeometry AffineMap
open scoped Real RealInnerProductSpace

private theorem inner_pos_of_acute (a b c : Plane) (ha : ∠ a b c < π/2) :
    0 < ⟪a-b,c-b⟫ := by
  have h : 0 < ⟪a-b,c-b⟫ / (‖a-b‖ * ‖c-b‖) := Real.arccos_lt_pi_div_two.mp ha
  exact (div_pos_iff.mp h).elim And.left
    (fun k => False.elim ((mul_nonneg (norm_nonneg _) (norm_nonneg _)).not_gt k.2))

/-- II.13: the perpendicular foot is inside BC and its rectangle gives the deficit. -/
theorem prop13 (a b c : Plane) (hbc : b ≠ c)
    (hb : ∠ a b c < π/2) (hc : ∠ a c b < π/2) :
    ∃ f, Sbtw ℝ b f c ∧ ⟪a-f,c-b⟫ = 0 ∧
      dist a c ^ 2 = dist a b ^ 2 + dist b c ^ 2 - 2 * dist b c * dist b f := by
  have hn := sq_pos_of_pos (norm_pos_iff.mpr (sub_ne_zero.mpr hbc.symm))
  have ht : 0 < footParam a b c := div_pos (inner_pos_of_acute _ _ _ hb) hn
  have hi := inner_pos_of_acute _ _ _ hc
  rw [show a-c = (a-b)-(c-b) by abel, show b-c = -(c-b) by abel,
      inner_neg_right, inner_sub_left, real_inner_self_eq_norm_sq] at hi
  have hu : footParam a b c < 1 := (div_lt_one hn).mpr (by linarith)
  obtain ⟨hp,he⟩ := foot_facts a b c hbc
  refine ⟨_,sbtw_lineMap_iff.mpr ⟨hbc,ht,hu⟩,hp,?_⟩
  rw [dist_left_lineMap,Real.norm_eq_abs,abs_of_pos ht,he]
  ring
end Euclid.BookII
