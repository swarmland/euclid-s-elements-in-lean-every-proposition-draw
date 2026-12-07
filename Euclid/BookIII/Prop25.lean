import Euclid.BookIII.Prop01
import Euclid.BookIII.Prop23

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Metric
open scoped Affine Real

noncomputable section

/-- The chord endpoints and an arc point reconstruct the unique circle of a segment. -/
theorem prop25 {a p b : Plane} (h : ¬Collinear ℝ ({a,p,b} : Set Plane)) :
    ∃! s : Sphere Plane,
      0 < s.radius ∧ a ∈ s ∧ p ∈ s ∧ b ∈ s ∧
        ∀ o r, dist a o = r → dist p o = r → dist b o = r →
          circleSegment s.center a b p s.radius = circleSegment o a b p r := by
  have hcenter := prop01 a p b h
  obtain ⟨o, ⟨hr, hp, hb⟩, hunique⟩ := hcenter
  let s : Sphere Plane := ⟨o, dist a o⟩
  refine ⟨s, ⟨hr, rfl, hp.symm, hb.symm, ?_⟩, ?_⟩
  · intro o' r' ha' hp' hb'
    have hap : a ≠ p := by
      intro he
      subst p
      apply h
      have hset : ({a,a,b} : Set Plane) = {a,b} := by ext x; simp
      rw [hset]
      exact collinear_pair ℝ a b
    have hpos : 0 < dist a o' := by
      apply dist_pos.mpr
      intro he
      have hz : r' = 0 := ha'.symm.trans (dist_eq_zero.mpr he)
      exact hap (he.trans (dist_eq_zero.mp (hp'.trans hz)).symm)
    have he : o' = o := hunique o' ⟨hpos, ha'.trans hp'.symm, ha'.trans hb'.symm⟩
    subst o'
    exact congrArg (circleSegment o a b p) ha'
  · intro s' ⟨hr', ha', hp', hb', _⟩
    have ha' : dist a s'.center = s'.radius := ha'
    have hp' : dist p s'.center = s'.radius := hp'
    have hb' : dist b s'.center = s'.radius := hb'
    have he := hunique s'.center ⟨ha'.trans_gt hr', ha'.trans hp'.symm, ha'.trans hb'.symm⟩
    apply Sphere.ext
    · exact he
    · rw [← ha', he]

end

end Euclid.BookIII
