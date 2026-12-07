import Euclid.BookIII.Prop21
import Euclid.BookIII.Prop25
import Euclid.BookI.Prop27

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

private theorem angle_apex_construct (a b : Plane) (hab : a ≠ b) {α : ℝ}
    (hα : 0 < α ∧ α < π) :
    ∃ p : Plane, p ∉ line[ℝ,a,b] ∧ ∠ a p b = α := by
  let θ := α / 2
  have hθ : 0 < θ ∧ θ < π / 2 := ⟨by dsimp [θ]; linarith [hα.1], by dsimp [θ]; linarith [hα.2]⟩
  have hsin : 0 < sin θ := sin_pos_of_pos_of_lt_pi hθ.1 (by linarith [hθ.2, pi_pos])
  have hcos : 0 < cos θ := cos_pos_of_mem_Ioo ⟨by linarith [hθ.1, pi_pos],hθ.2⟩
  let v := b - a
  let w := planeOrientation.rightAngleRotation v
  have hv : 0 < ‖v‖ := norm_pos_iff.mpr (sub_ne_zero.mpr hab.symm)
  have hw : ‖w‖ = ‖v‖ := planeOrientation.rightAngleRotation.norm_map v
  have hwv : ⟪w, v⟫ = 0 := planeOrientation.inner_rightAngleRotation_self v
  have hvw : ⟪v, w⟫ = 0 := (real_inner_comm _ _).trans hwv
  let k := (2 * sin θ)⁻¹
  have hk : 0 < k := inv_pos.mpr (mul_pos (by norm_num) hsin)
  have hkhalf : k * sin θ = (1 : ℝ) / 2 := by
    dsimp only [k]
    field_simp
  let p := a + ((1 / 2 : ℝ) • v + (k * cos θ) • w)
  have hpa : p - a = (1 / 2 : ℝ) • v + (k * cos θ) • w := add_sub_cancel_left a _
  have hp : p ∉ line[ℝ,a,b] := by
    intro h
    have hdir : p -ᵥ a ∈ vectorSpan ℝ ({a,b} : Set Plane) :=
      by simpa only [direction_affineSpan] using vsub_mem_direction h (left_mem_affineSpan_pair ℝ a b)
    obtain ⟨t, ht⟩ := mem_vectorSpan_pair_rev.mp hdir
    change t • v = p - a at ht
    have he := congrArg (fun x : Plane => ⟪w,x⟫) ht
    change ⟪w,t • v⟫ = ⟪w,p-a⟫ at he
    rw [hpa, inner_add_right, real_inner_smul_right, real_inner_smul_right,
      real_inner_smul_right, hwv, real_inner_self_eq_norm_sq, hw] at he
    simp only [mul_zero, zero_add] at he
    exact (mul_pos (mul_pos hk hcos) (sq_pos_of_pos hv)).ne' he.symm
  let u₁ := (-sin θ) • v - cos θ • w
  let u₂ := sin θ • v - cos θ • w
  have h₁ : a - p = k • u₁ := by
    rw [← neg_sub, hpa]
    dsimp only [u₁]
    conv_rhs => rw [smul_sub, smul_smul, smul_smul, mul_neg, hkhalf]
    module
  have h₂ : b - p = k • u₂ := by
    rw [show b - p = v - (p - a) by dsimp [v]; abel, hpa]
    dsimp only [u₂]
    conv_rhs => rw [smul_sub, smul_smul, smul_smul, hkhalf]
    module
  have hn₁ : ‖u₁‖ = ‖v‖ := by
    apply (sq_eq_sq₀ (norm_nonneg _) (norm_nonneg _)).mp
    dsimp only [u₁]
    rw [norm_sub_sq_real, norm_smul, norm_smul, real_inner_smul_left, real_inner_smul_right,
      hvw, mul_zero, mul_zero, mul_zero, sub_zero, hw, Real.norm_eq_abs, Real.norm_eq_abs,
      mul_pow, mul_pow, sq_abs, sq_abs, neg_sq, ← add_mul, sin_sq_add_cos_sq, one_mul]
  have hn₂ : ‖u₂‖ = ‖v‖ := by
    apply (sq_eq_sq₀ (norm_nonneg _) (norm_nonneg _)).mp
    dsimp only [u₂]
    rw [norm_sub_sq_real, norm_smul, norm_smul, real_inner_smul_left, real_inner_smul_right,
      hvw, mul_zero, mul_zero, mul_zero, sub_zero, hw, Real.norm_eq_abs, Real.norm_eq_abs,
      mul_pow, mul_pow, sq_abs, sq_abs, ← add_mul, sin_sq_add_cos_sq, one_mul]
  have hi : ⟪u₁, u₂⟫ = cos α * ‖v‖ ^ 2 := by
    dsimp only [u₁,u₂]
    simp only [inner_sub_left, inner_sub_right, real_inner_smul_left, real_inner_smul_right,
      hvw, hwv, real_inner_self_eq_norm_sq]
    rw [norm_smul, Real.norm_eq_abs, mul_pow, sq_abs, hw]
    have hc : cos α = cos θ ^ 2 - sin θ ^ 2 := by
      rw [show α = 2 * θ by dsimp [θ]; ring, cos_two_mul]
      nlinarith [sin_sq_add_cos_sq θ]
    rw [hc]
    ring
  refine ⟨p,hp,?_⟩
  change InnerProductGeometry.angle (a-p) (b-p) = α
  rw [h₁, h₂, InnerProductGeometry.angle_smul_smul hk.ne', InnerProductGeometry.angle,
    hi, hn₁, hn₂, ← pow_two, mul_div_cancel_right₀ _ (sq_pos_of_pos hv).ne']
  exact arccos_cos hα.1.le hα.2.le

/-- Construct a segment on a given chord that admits the prescribed ordinary angle. -/
theorem prop33 (a b : Plane) (hab : a ≠ b) (α : ℝ) (hα : 0 < α ∧ α < π) :
    ∃ s : Sphere Plane, ∃ p : Plane,
      0 < s.radius ∧ a ∈ s ∧ b ∈ s ∧ p ∈ s ∧ p ∉ line[ℝ,a,b] ∧
      ∠ a p b = α ∧ ∀ q ∈ s, (line[ℝ,a,b]).SSameSide p q → ∠ a q b = α := by
  obtain ⟨p, hp, hpα⟩ := angle_apex_construct a b hab hα
  have hn : ¬Collinear ℝ ({a,p,b} : Set Plane) :=
    affineIndependent_iff_not_collinear_set.mp
      (affineIndependent_of_ne_of_mem_of_notMem_of_mem hab (left_mem_affineSpan_pair ℝ a b)
        hp (right_mem_affineSpan_pair ℝ a b))
  obtain ⟨s, ⟨hr, ha, hp', hb, _⟩, _⟩ := prop25 hn
  refine ⟨s,p,hr,ha,hb,hp',hp,hpα,?_⟩
  intro q hq hside
  exact (prop21 ha hp' hq hb hab hside).symm.trans hpα

end

end Euclid.BookIII
