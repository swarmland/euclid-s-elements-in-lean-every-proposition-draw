import Euclid.BookIII.Prop09

namespace Euclid.BookIII

open Euclid.BookI Metric

/-- Three distinct common boundary points force the circles to coincide. -/
theorem prop10 (o p a b c : Plane) (r s : ℝ) (hr : 0 < r)
    (hdiff : sphere o r ≠ sphere p s)
    (hab : a ≠ b) (hbc : b ≠ c) (hac : a ≠ c)
    (ha : dist a o = r) (hb : dist b o = r) (hc : dist c o = r)
    (ha' : dist a p = s) (hb' : dist b p = s) (hc' : dist c p = s) : False := by
  have hp : p = o := prop09 o p a b c r hr hab hbc hac
    ha hb hc (ha'.trans hb'.symm) (ha'.trans hc'.symm)
  subst p
  have hrs : r = s := ha.symm.trans ha'
  exact hdiff (by rw [hrs])

end Euclid.BookIII
