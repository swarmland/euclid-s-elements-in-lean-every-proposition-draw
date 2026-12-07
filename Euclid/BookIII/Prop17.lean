import Euclid.BookIII.Prop07
import Euclid.BookIII.Prop16

namespace Euclid.BookIII

open Euclid.BookI Metric Real
open scoped RealInnerProductSpace

/-- Construct the two tangents through an arbitrary exterior point. -/
theorem prop17 {o p : Plane} {r : ℝ} (hr : 0 < r) (hout : r < dist p o) :
    ∃ q₁ q₂ : Plane, q₁ ≠ q₂ ∧ ∀ q ∈ ({q₁, q₂} : Set Plane),
      dist q o = r ∧ ⟪q - o, p - q⟫ = 0 ∧
        ∀ t : ℝ, dist (q + t • (p - q)) o = r ↔ t = 0 := by
  let d := dist p o
  have hd : 0 < d := hr.trans hout
  obtain ⟨u, hu, hp⟩ := diameterDirection (dist_pos.mp hd)
  let v := planeOrientation.rightAngleRotation u
  have hv : ‖v‖ = 1 := (planeOrientation.rightAngleRotation.norm_map u).trans hu
  have hvu : ⟪v, u⟫ = 0 := planeOrientation.inner_rightAngleRotation_self u
  have huv : ⟪u, v⟫ = 0 := by simpa [real_inner_comm] using hvu
  let a := r ^ 2 / d
  have ha : 0 < a := div_pos (sq_pos_of_pos hr) hd
  have halt : a < r := by
    have h := mul_lt_mul_of_pos_left hout hr
    exact (div_lt_iff₀ hd).2 (by simpa only [pow_two] using h)
  let b := sqrt (r ^ 2 - a ^ 2)
  have hab : 0 < r ^ 2 - a ^ 2 := by
    have h := (sq_lt_sq₀ ha.le hr.le).mpr halt
    linarith
  have hb : 0 < b := sqrt_pos.mpr hab
  have hb₂ : b ^ 2 = r ^ 2 - a ^ 2 := sq_sqrt hab.le
  let contact := fun s : ℝ => o + (a • u + s • v)
  have hcontact (s : ℝ) (hs : s ^ 2 = b ^ 2) :
      dist (contact s) o = r ∧ ⟪contact s - o, p - contact s⟫ = 0 ∧
        ∀ t : ℝ, dist (contact s + t • (p - contact s)) o = r ↔ t = 0 := by
    have hc : contact s - o = a • u + s • v := add_sub_cancel_left o _
    have hrad : dist (contact s) o = r := by
      apply (sq_eq_sq₀ dist_nonneg hr.le).mp
      rw [dist_eq_norm, hc, norm_add_sq_real, norm_smul, norm_smul,
        real_inner_smul_left, real_inner_smul_right, huv, hu, hv,
        mul_one, mul_one, Real.norm_eq_abs, Real.norm_eq_abs, sq_abs, sq_abs, hs, hb₂]
      ring
    have ha' : ⟪contact s - o, u⟫ = a := by
      rw [hc, inner_add_left, real_inner_smul_left, real_inner_smul_left,
        real_inner_self_eq_norm_sq, hu, hvu]
      ring
    have hperp : ⟪contact s - o, p - contact s⟫ = 0 := by
      rw [show p - contact s = (p - o) - (contact s - o) by abel,
        inner_sub_right, show p - o = d • u by rw [hp, add_sub_cancel_left],
        real_inner_smul_right, ha', real_inner_self_eq_norm_sq, ← dist_eq_norm, hrad]
      rw [mul_comm d a, div_mul_cancel₀ _ hd.ne']
      ring
    have hne : p - contact s ≠ 0 := by
      intro h
      have he := sub_eq_zero.mp h
      exact hout.ne (hrad ▸ congrArg (fun x : Plane => dist x o) he.symm)
    refine ⟨hrad, hperp, fun t => ⟨?_, ?_⟩⟩
    · intro h
      by_contra hne'
      exact (tangent_ray_distance hrad hne hne' hperp).ne h.symm
    · rintro rfl
      simpa only [zero_smul, add_zero] using hrad
  refine ⟨contact b, contact (-b), ?_, ?_⟩
  · intro h
    have hv' : b • v = (-b) • v := add_left_cancel (add_left_cancel h)
    have h := congrArg (fun x : Plane => ⟪x, v⟫) hv'
    change ⟪b • v, v⟫ = ⟪(-b) • v, v⟫ at h
    simp only [real_inner_smul_left, real_inner_self_eq_norm_sq, hv, one_pow, mul_one] at h
    linarith
  · intro q hq
    rcases Set.mem_insert_iff.mp hq with rfl | hq
    · exact hcontact b rfl
    · obtain rfl := Set.mem_singleton_iff.mp hq
      exact hcontact (-b) (neg_sq b)

end Euclid.BookIII
