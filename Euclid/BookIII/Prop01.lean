import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Circumcenter

namespace Euclid.BookIII

open Euclid.BookI Affine AffineSubspace EuclideanGeometry

/-- III.1: three noncollinear points of a circle determine its center. -/
theorem prop01 (a b c : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane)) :
    ∃! o : Plane, 0 < dist a o ∧ dist a o = dist b o ∧ dist a o = dist c o := by
  let s : Triangle ℝ Plane := ⟨![a,b,c], affineIndependent_iff_not_collinear_set.mpr h⟩
  have ha : dist a s.circumcenter = s.circumradius := s.dist_circumcenter_eq_circumradius 0
  have hb : dist b s.circumcenter = s.circumradius := s.dist_circumcenter_eq_circumradius 1
  have hc : dist c s.circumcenter = s.circumradius := s.dist_circumcenter_eq_circumradius 2
  refine ⟨s.circumcenter, ⟨ha.trans_gt s.circumradius_pos, ha.trans hb.symm, ha.trans hc.symm⟩, ?_⟩
  intro o ho
  have hspan : affineSpan ℝ (Set.range s.points) = ⊤ := s.span_eq_top (by simp [Plane])
  apply s.eq_circumcenter_of_dist_eq (r := dist a o) (by simp [hspan])
  intro i
  fin_cases i
  · rfl
  · exact ho.2.1.symm
  · exact ho.2.2.symm

end Euclid.BookIII
