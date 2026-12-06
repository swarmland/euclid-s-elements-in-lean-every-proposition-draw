import Euclid.BookI.Prop28

namespace Euclid.BookI

open InnerProductGeometry

/-- Independent directions in the plane span every displacement between
the two origins, so the associated straight lines must meet. -/
theorem proportional_of_nonintersection (t u v : Plane) (hu : u ≠ 0)
    (h : ∀ r s : ℝ, r • u ≠ t + s • v) : ∃ k : ℝ, v = k • u := by
  have dep : ¬LinearIndependent ℝ ![u,v] := by
    intro ind
    have span := ind.span_eq_top_of_card_eq_finrank (by simp [Plane])
    have ht : t ∈ Submodule.span ℝ ({u,v} : Set Plane) := by
      simpa [Set.pair_comm] using (show t ∈ Submodule.span ℝ (Set.range ![u,v]) from span.symm ▸ Submodule.mem_top)
    obtain ⟨r,s,eqn⟩ := Submodule.mem_span_pair.mp ht
    apply h r (-s)
    rw [← eqn, neg_smul, add_neg_cancel_right]
  exact (planeOrientation.oangle_eq_zero_or_eq_pi_iff_right_eq_smul.mp
    (planeOrientation.oangle_eq_zero_or_eq_pi_iff_not_linearIndependent.mpr dep)).resolve_left hu

/-- I.29: alternate and corresponding angles are equal, and same-side
interior angles are supplementary. Signed areas select the alternate rays. -/
theorem prop29 (t u v : Plane) (hu : u ≠ 0)
    (h : ∀ r s : ℝ, r • u ≠ t + s • v)
    (hside : planeOrientation.areaForm t u * planeOrientation.areaForm t v < 0) :
    angle t u = angle (-t) v ∧ angle (-t) (-u) = angle (-t) v ∧
    angle t (-u) + angle (-t) v = Real.pi := by
  obtain ⟨k,rfl⟩ := proportional_of_nonintersection t u v hu h
  have hk : k < 0 := by
    by_contra! hn
    simp only [map_smul, smul_eq_mul] at hside
    nlinarith [mul_nonneg hn (sq_nonneg (planeOrientation.areaForm t u))]
  rw [angle_smul_right_of_neg _ _ hk, angle_neg_left, angle_neg_right]
  exact ⟨by ring, rfl, by ring⟩

end Euclid.BookI
