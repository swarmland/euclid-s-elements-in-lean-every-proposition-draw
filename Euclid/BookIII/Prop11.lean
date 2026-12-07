import Euclid.BookIII.Prop07
import Mathlib.Analysis.Convex.StrictConvexBetween
import Mathlib.Analysis.InnerProductSpace.Convex

namespace Euclid.BookIII

open Euclid.BookI Metric

/-- The contact of nested distinct circles lies beyond the inner center. -/
theorem prop11 (o i p : Plane) (r s : ℝ) (hs : 0 < s)
    (hin : closedBall i s ⊆ closedBall o r)
    (hdiff : sphere o r ≠ sphere i s)
    (hpo : dist p o = r) (hpi : dist p i = s) :
    Sbtw ℝ o i p := by
  have hne : o ≠ i := by
    intro h
    subst i
    exact hdiff (congrArg (sphere o) (hpo.symm.trans hpi))
  have hd : 0 < dist i o := dist_pos.mpr hne.symm
  obtain ⟨u, hu, hdir⟩ := diameterDirection hne.symm
  let d := dist i o
  let q := o + (d + s) • u
  have hqi : dist q i = s := by
    have hvec : q - i = s • u := calc
      q - i = q - (o + d • u) := congrArg (q - ·) hdir
      _ = s • u := by
        dsimp only [q]
        rw [add_smul]
        abel
    rw [dist_eq_norm, hvec, norm_smul, hu, mul_one, Real.norm_eq_abs, abs_of_pos hs]
  have hqr : dist q o ≤ r := mem_closedBall.mp (hin (mem_closedBall.mpr hqi.le))
  rw [show q = o + (d + s) • u from rfl, endpoint_radius o u _ hu,
    abs_of_pos (add_pos hd hs)] at hqr
  have tri := dist_triangle p i o
  have heq : dist o i + dist i p = dist o p := by
    rw [dist_comm o i, dist_comm i p, dist_comm o p, hpo, hpi]
    change d + s = r
    rw [hpo, hpi] at tri
    exact hqr.antisymm (by simpa only [add_comm] using tri)
  exact ⟨dist_add_dist_eq_iff.mp heq, hne.symm, (dist_pos.mp (show 0 < dist p i from hpi ▸ hs)).symm⟩

end Euclid.BookIII
