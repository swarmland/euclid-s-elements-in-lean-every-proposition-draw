import Euclid.BookI.Prop27

namespace Euclid.BookIII
open Euclid.BookI
open scoped RealInnerProductSpace

local notation "area" => planeOrientation.areaForm

private theorem sq_dist_on_circle (o p x : Plane) (r : ℝ) (hx : dist x o = r) :
    dist p x ^ 2 = ‖p-o‖ ^ 2 + r^2 - 2 * ⟪p-o,x-o⟫ := by
  rw [dist_eq_norm, show p-x = (p-o)-(x-o) by abel, norm_sub_sq_real, ← dist_eq_norm, ← dist_eq_norm, hx]
  ring

private theorem axial_ext {u x y : Plane} (hu : ‖u‖ = 1)
    (hi : ⟪u,x⟫ = ⟪u,y⟫) (ha : area u x = area u y) : x = y := by
  have h := planeOrientation.inner_sq_add_areaForm_sq u (x-y)
  rw [inner_sub_right, map_sub, hi, ha, sub_self, sub_self, hu] at h
  simp only [zero_pow (by decide : 2 ≠ 0), zero_add, one_pow, one_mul] at h
  exact sub_eq_zero.mp (norm_eq_zero.mp (eq_zero_of_pow_eq_zero h.symm))

private theorem equalAxialDistance {u x y : Plane} (hu : ‖u‖ = 1)
    (hi : ⟪u,x⟫ = ⟪u,y⟫) (hn : ‖x‖ = ‖y‖) :
    y = x ∨ y = (2 * ⟪u,x⟫) • u - x := by
  have hx := planeOrientation.inner_sq_add_areaForm_sq u x
  have hy := planeOrientation.inner_sq_add_areaForm_sq u y
  rw [hi, hn] at hx
  have hsq : area u y ^ 2 = area u x ^ 2 := by linarith
  have hz : (area u y - area u x) * (area u y + area u x) = 0 := by nlinarith only [hsq]
  rcases mul_eq_zero.mp hz with h | h
  · exact Or.inl (axial_ext hu hi.symm (sub_eq_zero.mp h))
  · refine Or.inr (axial_ext hu ?_ ?_)
    · rw [hi.symm, inner_sub_right, real_inner_smul_right, real_inner_self_eq_norm_sq, hu]
      ring
    · rw [map_sub, map_smul, Orientation.areaForm_apply_self, smul_zero, zero_sub]
      linarith

private theorem axial_coordinate {u x : Plane} (hu : ‖u‖ = 1) :
    ⟪u, (2 * ⟪u, x⟫) • u - x⟫ = ⟪u, x⟫ := by
  rw [inner_sub_right, real_inner_smul_right, real_inner_self_eq_norm_sq, hu]
  ring

private theorem reflect_area (u x : Plane) :
    area u ((2 * ⟪u, x⟫) • u - x) = -area u x := by
  rw [map_sub, map_smul, Orientation.areaForm_apply_self, smul_zero, zero_sub]

private theorem reflect_norm {u x : Plane} (hu : ‖u‖ = 1) :
    ‖(2 * ⟪u, x⟫) • u - x‖ = ‖x‖ := by
  have hx := planeOrientation.inner_sq_add_areaForm_sq u x
  have hy := planeOrientation.inner_sq_add_areaForm_sq u ((2 * ⟪u, x⟫) • u - x)
  rw [axial_coordinate hu, reflect_area, neg_sq, hu, one_pow, one_mul] at hy
  rw [hu, one_pow, one_mul] at hx
  nlinarith [norm_nonneg x, norm_nonneg ((2 * ⟪u, x⟫) • u - x)]

private theorem axial_distance_sq (o x u : Plane) (t r : ℝ) (hu : ‖u‖ = 1)
    (hx : dist x o = r) :
    dist (o + t • u) x ^ 2 = t ^ 2 + r ^ 2 - 2 * t * ⟪u, x - o⟫ := by
  rw [sq_dist_on_circle _ _ _ r hx, add_sub_cancel_left, norm_smul, Real.norm_eq_abs,
    hu, mul_one, sq_abs, real_inner_smul_left]
  ring

/-- The distance to the center of a point on a unit axis is its absolute coordinate. -/
theorem endpoint_radius (o u : Plane) (t : ℝ) (hu : ‖u‖ = 1) :
    dist (o + t • u) o = |t| := by
  rw [dist_eq_norm, add_sub_cancel_left, norm_smul, Real.norm_eq_abs, hu, mul_one]

/-- Along the positive axis, distances to the circle decrease with axial projection. -/
theorem axial_order {o u x y : Plane} {t r : ℝ} (hu : ‖u‖ = 1) (ht : 0 < t)
    (hx : dist x o = r) (hy : dist y o = r) :
    dist (o + t • u) x < dist (o + t • u) y ↔ ⟪u, y - o⟫ < ⟪u, x - o⟫ := by
  have hx' := axial_distance_sq o x u t r hu hx
  have hy' := axial_distance_sq o y u t r hu hy
  constructor
  · intro h
    have hs := (sq_lt_sq₀ dist_nonneg dist_nonneg).2 h
    rw [hx', hy'] at hs
    by_contra! hc
    have hm := mul_nonneg ht.le (sub_nonneg.mpr hc)
    nlinarith only [hs, hm]
  · intro h
    apply (sq_lt_sq₀ dist_nonneg dist_nonneg).1
    have hs := mul_pos ht (sub_pos.mpr h)
    rw [hx', hy']
    nlinarith only [hs]

/-- Along the negative axis, distances to the circle increase with axial projection. -/
theorem axial_order_negative {o u x y : Plane} {t r : ℝ} (hu : ‖u‖ = 1) (ht : t < 0)
    (hx : dist x o = r) (hy : dist y o = r) :
    dist (o + t • u) x < dist (o + t • u) y ↔ ⟪u, x - o⟫ < ⟪u, y - o⟫ := by
  have hx' := axial_distance_sq o x u t r hu hx
  have hy' := axial_distance_sq o y u t r hu hy
  constructor
  · intro h
    have hs := (sq_lt_sq₀ dist_nonneg dist_nonneg).2 h
    rw [hx', hy'] at hs
    by_contra! hc
    have hm := mul_nonneg (neg_nonneg.mpr ht.le) (sub_nonneg.mpr hc)
    nlinarith only [hs, hm]
  · intro h
    apply (sq_lt_sq₀ dist_nonneg dist_nonneg).1
    have hs := mul_pos (neg_pos.mpr ht) (sub_pos.mpr h)
    rw [hx', hy']
    nlinarith only [hs]

/-- The only equal-length contact off the diameter is on its opposite side. -/
theorem axialEqualDistances {o u x : Plane} {t r : ℝ}
    (hu : ‖u‖ = 1) (ht : 0 < t) (hx : dist x o = r)
    (hoff : area u (x - o) ≠ 0) :
    ∃ y : Plane, y ≠ x ∧ dist y o = r ∧
      dist (o + t • u) y = dist (o + t • u) x ∧ area u (y - o) = -area u (x - o) ∧
      ∀ z : Plane, dist z o = r → dist (o + t • u) z = dist (o + t • u) x →
        z = x ∨ z = y := by
  let v := (2 * ⟪u, x - o⟫) • u - (x - o)
  let y := o + v
  have hy : y - o = v := add_sub_cancel_left o v
  have hyarea : area u (y - o) = -area u (x - o) := by
    rw [hy]
    exact reflect_area u (x - o)
  have hyRad : dist y o = r := by
    rw [dist_eq_norm, hy]
    exact (reflect_norm hu).trans (by simpa only [dist_eq_norm] using hx)
  refine ⟨y, ?_, hyRad, ?_, hyarea, ?_⟩
  · intro he
    rw [he] at hyarea
    exact hoff (by linarith)
  · apply (sq_eq_sq₀ dist_nonneg dist_nonneg).1
    rw [axial_distance_sq o y u t r hu hyRad, axial_distance_sq o x u t r hu hx,
      hy, axial_coordinate hu]
  · intro z hzRad hzDist
    have hs : dist (o + t • u) z ^ 2 = dist (o + t • u) x ^ 2 := congrArg (· ^ 2) hzDist
    rw [axial_distance_sq o z u t r hu hzRad, axial_distance_sq o x u t r hu hx] at hs
    have he : ⟪u, z - o⟫ = ⟪u, x - o⟫ := by
      apply (mul_left_cancel₀ (by positivity : (2 : ℝ) * t ≠ 0))
      linarith
    have hn : ‖x - o‖ = ‖z - o‖ := by
      simpa only [dist_eq_norm] using hx.trans hzRad.symm
    rcases equalAxialDistance hu he.symm hn with h | h
    · exact Or.inl (sub_left_injective h)
    · exact Or.inr (sub_left_injective (h.trans hy.symm))

/-- Orient the diameter toward the given point, using its distance from the center. -/
theorem diameterDirection {o p : Plane} (hp : p ≠ o) :
    ∃ u : Plane, ‖u‖ = 1 ∧ p = o + dist p o • u := by
  let d := dist p o
  have hd : 0 < d := dist_pos.mpr hp
  refine ⟨d⁻¹ • (p - o), ?_, ?_⟩
  · rw [norm_smul, ← dist_eq_norm, Real.norm_eq_abs, abs_of_pos (inv_pos.mpr hd)]
    exact inv_mul_cancel₀ hd.ne'
  · rw [show dist p o = d from rfl, smul_smul, mul_inv_cancel₀ hd.ne', one_smul]
    abel

/-- Distance order, the two unique diameter extrema, and the equal-distance pairs of III.7. -/
theorem prop07 (o p : Plane) (r : ℝ) (hp : p ≠ o) (hin : dist p o < r) :
    ∃ u : Plane, ‖u‖ = 1 ∧ p = o + dist p o • u ∧
      let near := o + r • u
      let far := o + (-r) • u
      dist near o = r ∧ dist far o = r ∧
      (∀ x, dist x o = r → x ≠ near → dist p near < dist p x) ∧
      (∀ x, dist x o = r → x ≠ far → dist p x < dist p far) ∧
      (∀ x y, dist x o = r → dist y o = r →
        (dist far x < dist far y ↔ dist p y < dist p x)) ∧
      (∀ x, dist x o = r → area u (x - o) ≠ 0 →
        ∃ y, y ≠ x ∧ dist y o = r ∧ dist p y = dist p x ∧
          area u (y - o) = -area u (x - o) ∧
          ∀ z, dist z o = r → dist p z = dist p x → z = x ∨ z = y) := by
  obtain ⟨u, hu, hp'⟩ := diameterDirection hp
  have ht : 0 < dist p o := dist_pos.mpr hp
  have hr := ht.trans hin
  let near := o + r • u
  let far := o + (-r) • u
  have hn : dist near o = r := (endpoint_radius o u r hu).trans (abs_of_pos hr)
  have hf : dist far o = r := by
    rw [show far = o + (-r) • u from rfl, endpoint_radius o u (-r) hu, abs_neg, abs_of_pos hr]
  refine ⟨u, hu, hp', hn, hf, ?_, ?_, ?_, ?_⟩
  · intro x hx hnx
    have h : dist near near < dist near x := by
      rw [dist_self]
      exact dist_pos.mpr hnx.symm
    have ho := (axial_order hu hr hn hx).1 h
    conv_lhs => rw [hp']
    conv_rhs => rw [hp']
    exact (axial_order hu ht hn hx).2 ho
  · intro x hx hfx
    have h : dist far far < dist far x := by
      rw [dist_self]
      exact dist_pos.mpr hfx.symm
    have ho := (axial_order_negative hu (neg_neg_of_pos hr) hf hx).1 h
    conv_lhs => rw [hp']
    conv_rhs => rw [hp']
    exact (axial_order hu ht hx hf).2 ho
  · intro x y hx hy
    calc
      dist far x < dist far y ↔ ⟪u, x - o⟫ < ⟪u, y - o⟫ :=
        axial_order_negative hu (neg_neg_of_pos hr) hx hy
      _ ↔ dist p y < dist p x := by
        conv_rhs => rw [hp']
        exact (axial_order hu ht hy hx).symm
  · intro x hx hoff
    have h := axialEqualDistances hu ht hx hoff
    rw [hp']
    exact h

end Euclid.BookIII
