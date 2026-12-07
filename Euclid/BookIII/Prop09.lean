import Euclid.BookIII.Prop01
import Euclid.BookIII.Prop02
import Mathlib.Geometry.Euclidean.Sphere.Basic
namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Metric

/-- Three distinct points on a circle identify any equidistant point as its center. -/
theorem prop09 (o p a b c : Plane) (r : ℝ) (hr : 0 < r)
    (hab : a ≠ b) (hbc : b ≠ c) (hac : a ≠ c)
    (ha : dist a o = r) (hb : dist b o = r) (hc : dist c o = r)
    (hpa : dist a p = dist b p) (hpc : dist a p = dist c p) : p = o := by
  have hn : ¬ Collinear ℝ ({a,b,c} : Set Plane) := by
    intro h
    let s : Sphere Plane := ⟨o,r⟩
    have ha' : a ∈ s := ha
    have hc' : c ∈ s := hc
    have hm : Wbtw ℝ a b c := wbtw_of_collinear_of_dist_center_le_radius h ha' hb.le hc' hac
    have hs : Sbtw ℝ a b c := ⟨hm,hab.symm,hbc⟩
    have hseg : b ∈ openSegment ℝ a c := by
      rw [openSegment_eq_image_lineMap]
      exact hs.mem_image_Ioo
    exact (prop02 o a c b r ha hc hac hseg).ne hb
  have hp : 0 < dist a p := by
    apply dist_pos.mpr
    intro h
    rw [← h, dist_self] at hpa
    exact hab (dist_eq_zero.mp hpa.symm).symm
  exact (prop01 a b c hn).unique ⟨hp,hpa,hpc⟩ ⟨ha.trans_gt hr,ha.trans hb.symm,ha.trans hc.symm⟩

end Euclid.BookIII
