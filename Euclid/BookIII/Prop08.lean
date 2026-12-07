import Euclid.BookIII.Prop07

namespace Euclid.BookIII

open Euclid.BookI
open scoped RealInnerProductSpace

/-- The quadratic for the intersection of the ray from P through the known contact X.
The parameter 1 is X and the other contact has parameter power divided by PX². -/
theorem secant_parameter {o p x : Plane} {r s : ℝ} (hx : dist x o = r) :
    dist (p + s • (x - p)) o = r ↔
      (s - 1) * (s * dist x p ^ 2 - (dist p o ^ 2 - r ^ 2)) = 0 := by
  have hr : 0 ≤ r := hx ▸ dist_nonneg
  have hOne : (p - o) + (x - p) = x - o := by abel
  have hExpand := norm_add_sq_real (p - o) (x - p)
  rw [hOne, ← dist_eq_norm, ← dist_eq_norm, ← dist_eq_norm, hx] at hExpand
  have hPoint : p + s • (x - p) - o = (p - o) + s • (x - p) := by abel
  have hSquare :
      dist (p + s • (x - p)) o ^ 2 - r ^ 2 =
        (s - 1) * (s * dist x p ^ 2 - (dist p o ^ 2 - r ^ 2)) := by
    rw [dist_eq_norm, hPoint, norm_add_sq_real, real_inner_smul_right, norm_smul,
      Real.norm_eq_abs, mul_pow, sq_abs, ← dist_eq_norm, ← dist_eq_norm]
    linear_combination -s * hExpand
  rw [← hSquare, sub_eq_zero]
  exact (sq_eq_sq₀ dist_nonneg hr).symm

/-- The second contact on a ray from an exterior point is at a positive parameter. Its
position compared with parameter 1 determines the near and far arcs, including tangency. -/
theorem secant_contacts {o p x : Plane} {r : ℝ} (hout : r < dist p o)
    (hx : dist x o = r) :
    ∃ s : ℝ, 0 < s ∧ dist (p + s • (x - p)) o = r ∧
      (∀ t : ℝ, dist (p + t • (x - p)) o = r ↔ t = 1 ∨ t = s) ∧
      (1 ≤ s ↔ dist p x ^ 2 ≤ dist p o ^ 2 - r ^ 2) ∧
      (s ≤ 1 ↔ dist p o ^ 2 - r ^ 2 ≤ dist p x ^ 2) := by
  have hr : 0 ≤ r := hx ▸ dist_nonneg
  have hpx : x ≠ p := by
    intro h
    subst x
    exact hout.ne hx.symm
  have hden : 0 < dist x p ^ 2 := sq_pos_of_pos (dist_pos.mpr hpx)
  have hpwr : 0 < dist p o ^ 2 - r ^ 2 := by
    have hs := (sq_lt_sq₀ hr dist_nonneg).2 hout
    linarith
  let s := (dist p o ^ 2 - r ^ 2) / dist x p ^ 2
  have hs : s * dist x p ^ 2 = dist p o ^ 2 - r ^ 2 :=
    div_mul_cancel₀ _ hden.ne'
  have hRoots (t : ℝ) : dist (p + t • (x - p)) o = r ↔ t = 1 ∨ t = s := by
    rw [secant_parameter hx, mul_eq_zero, sub_eq_zero, sub_eq_zero, ← hs]
    constructor
    · rintro (h | h)
      · exact Or.inl h
      · exact Or.inr (mul_right_cancel₀ hden.ne' h)
    · rintro (h | h)
      · exact Or.inl h
      · exact Or.inr (congrArg (· * dist x p ^ 2) h)
  refine ⟨s, div_pos hpwr hden, (hRoots s).2 (Or.inr rfl), hRoots, ?_, ?_⟩
  · rw [dist_comm p x, le_div_iff₀ hden, one_mul]
  · rw [dist_comm p x, div_le_iff₀ hden, one_mul]

/-- Exterior diameter extrema, the exact order of both arcs, and the reflected pairs. The
near and far arcs can be read from the relative ray parameters in `secant_contacts`. -/
theorem prop08 (o p : Plane) (r : ℝ) (hr : 0 < r) (hout : r < dist p o) :
    ∃ u : Plane, ‖u‖ = 1 ∧ p = o + dist p o • u ∧
      let near := o + r • u
      let far := o + (-r) • u
      dist near o = r ∧ dist far o = r ∧
      (∀ x, dist x o = r → x ≠ near → dist p near < dist p x) ∧
      (∀ x, dist x o = r → x ≠ far → dist p x < dist p far) ∧
      (∀ x y, dist x o = r → dist y o = r →
        (dist near x < dist near y ↔ dist p x < dist p y) ∧
        (dist far x < dist far y ↔ dist p y < dist p x)) ∧
      (∀ x, dist x o = r → planeOrientation.areaForm u (x - o) ≠ 0 →
        ∃ y, y ≠ x ∧ dist y o = r ∧ dist p y = dist p x ∧
          planeOrientation.areaForm u (y - o) = -planeOrientation.areaForm u (x - o) ∧
          ∀ z, dist z o = r → dist p z = dist p x → z = x ∨ z = y) := by
  have ht := hr.trans hout
  obtain ⟨u, hu, hp⟩ := diameterDirection (dist_pos.mp ht)
  let near := o + r • u
  let far := o + (-r) • u
  have hn : dist near o = r := (endpoint_radius o u r hu).trans (abs_of_pos hr)
  have hf : dist far o = r := by
    rw [show far = o + (-r) • u from rfl, endpoint_radius o u (-r) hu, abs_neg, abs_of_pos hr]
  have hNear (x y : Plane) (hx : dist x o = r) (hy : dist y o = r) :
      dist near x < dist near y ↔ dist p x < dist p y := by
    conv_rhs => rw [hp]
    exact (axial_order hu hr hx hy).trans (axial_order hu ht hx hy).symm
  have hFar (x y : Plane) (hx : dist x o = r) (hy : dist y o = r) :
      dist far x < dist far y ↔ dist p y < dist p x := by
    conv_rhs => rw [hp]
    exact (axial_order_negative hu (neg_neg_of_pos hr) hx hy).trans
      (axial_order hu ht hy hx).symm
  refine ⟨u, hu, hp, hn, hf, ?_, ?_, ?_, ?_⟩
  · intro x hx hnx
    apply (hNear near x hn hx).1
    rw [dist_self]
    exact dist_pos.mpr hnx.symm
  · intro x hx hfx
    apply (hFar far x hf hx).1
    rw [dist_self]
    exact dist_pos.mpr hfx.symm
  · intro x y hx hy
    exact ⟨hNear x y hx hy, hFar x y hx hy⟩
  · intro x hx hoff
    rw [hp]
    exact axialEqualDistances hu ht hx hoff

end Euclid.BookIII
