import Euclid.BookIII.Prop11
import Euclid.BookIII.Prop12

namespace Euclid.BookIII

open Euclid.BookI Metric AffineMap

private theorem same_contact_on_ray {o i p q : Plane} {t u : ℝ}
    (hoi : o ≠ i) (ht : 0 ≤ t) (hu : 0 ≤ u)
    (hp : lineMap o i t = p) (hq : lineMap o i u = q)
    (hd : dist p o = dist q o) : p = q := by
  rw [← hp, ← hq, dist_comm (lineMap o i t) o, dist_comm (lineMap o i u) o,
    dist_left_lineMap, dist_left_lineMap, Real.norm_eq_abs, Real.norm_eq_abs,
    abs_of_nonneg ht, abs_of_nonneg hu] at hd
  rw [mul_right_cancel₀ (dist_pos.mpr hoi).ne' hd] at hp
  exact hp.symm.trans hq

/-- Internally or externally tangent circles cannot have two distinct contacts. -/
theorem prop13 (o i p q : Plane) (r s : ℝ) (hr : 0 < r) (hs : 0 < s)
    (hp : dist p o = r ∧ dist p i = s) (hq : dist q o = r ∧ dist q i = s)
    (ht : (closedBall i s ⊆ closedBall o r ∧ sphere o r ≠ sphere i s) ∨
      Disjoint (ball o r) (ball i s)) : p = q := by
  rcases ht with ⟨hin, hdiff⟩ | hout
  · have h1 := (sbtw_iff_left_ne_and_right_mem_image_Ioi.mp
      (prop11 o i p r s hs hin hdiff hp.1 hp.2))
    have h2 := (sbtw_iff_left_ne_and_right_mem_image_Ioi.mp
      (prop11 o i q r s hs hin hdiff hq.1 hq.2))
    obtain ⟨t, ht, hp'⟩ := h1.2
    obtain ⟨u, hu, hq'⟩ := h2.2
    exact same_contact_on_ray h1.1 (zero_le_one.trans ht.le) (zero_le_one.trans hu.le)
      hp' hq' (hp.1.trans hq.1.symm)
  · have h1 := prop12 o i p r s hr hs hout hp.1 hp.2
    have h2 := prop12 o i q r s hr hs hout hq.1 hq.2
    obtain ⟨t, ht, hp'⟩ := h1.mem_image_Ioo
    obtain ⟨u, hu, hq'⟩ := h2.mem_image_Ioo
    exact same_contact_on_ray h1.left_ne_right ht.1.le hu.1.le hp' hq' (hp.1.trans hq.1.symm)

end Euclid.BookIII
