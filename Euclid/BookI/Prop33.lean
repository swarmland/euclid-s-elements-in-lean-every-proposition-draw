import Euclid.BookI.Prop31
import Mathlib.Analysis.Normed.Module.Ray

namespace Euclid.BookI

open AffineSubspace
open scoped Affine

/-- I.33: matching endpoints of equal, equally directed parallel segments
gives equal connectors with parallel supporting lines. -/
theorem prop33 (a b c d : Plane) (hlen : dist b a = dist d c)
    (hdir : SameRay ℝ (b-a) (d-c)) :
    dist c a = dist d b ∧ line[ℝ,a,c] ∥ line[ℝ,b,d] := by
  have he := hdir.eq_of_norm_eq (by simpa only [dist_eq_norm] using hlen)
  have hc : c-a = d-b := by
    linear_combination (norm := abel) he
  refine ⟨by simp only [dist_eq_norm, hc], ?_⟩
  apply affineSpan_pair_parallel_iff_exists_unit_smul'.mpr
  exact ⟨1, by simpa only [one_smul, vsub_eq_sub, Units.val_one] using hc⟩

end Euclid.BookI
