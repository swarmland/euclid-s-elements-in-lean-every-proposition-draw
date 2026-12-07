import Euclid.BookI.Prop23

namespace Euclid.BookI

instance planeRankTwo : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩

noncomputable abbrev planeOrientation := (EuclideanSpace.basisFun (Fin 2) ℝ).toBasis.orientation

/-- I.27, with E as origin, F=t, EA directed by u and FD by v.
The sign condition selects opposite sides of EF for the alternate rays.
The conclusion ranges over both complete straight lines. -/
theorem prop27 (t u v : Plane) (ht : t ≠ 0) (hu : u ≠ 0) (hv : v ≠ 0)
    (htrans : ∀ k : ℝ, t ≠ k • u)
    (hside : (planeOrientation.oangle t u).sign = (planeOrientation.oangle (-t) v).sign)
    (ha : InnerProductGeometry.angle t u = InnerProductGeometry.angle (-t) v) :
    ∀ r s : ℝ, r • u ≠ t + s • v := by
  let o := planeOrientation
  have he := o.oangle_eq_of_angle_eq_of_sign_eq ha hside
  have hturn : o.oangle t u = o.oangle t (-v) := by
    simpa only [o.oangle_neg_left_eq_neg_right] using he
  have hz : o.oangle u (-v) = 0 := by
    rw [← o.oangle_sub_left ht hu (neg_ne_zero.mpr hv), ← hturn, sub_self]
  obtain ⟨k, _, hk⟩ := (o.oangle_eq_zero_iff_sameRay.mp hz).exists_nonneg_left hu
  have hkv : v = -(k • u) := by rw [hk, neg_neg]
  intro r s h
  apply htrans (r+s*k)
  rw [hkv, smul_neg, smul_smul, ← sub_eq_add_neg] at h
  rw [add_smul, h, sub_add_cancel]

end Euclid.BookI
