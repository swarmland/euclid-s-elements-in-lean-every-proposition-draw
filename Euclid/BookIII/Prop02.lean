import Euclid.BookI.Prop04
import Mathlib.Analysis.InnerProductSpace.Convex

namespace Euclid.BookIII

open Euclid.BookI Metric

/-- III.2: every interior point of a nonzero chord lies inside the circle. -/
theorem prop02 (o a b p : Plane) (r : ℝ) (ha : dist a o = r) (hb : dist b o = r)
    (hab : a ≠ b) (hp : p ∈ openSegment ℝ a b) : dist p o < r := by
  apply mem_ball.mp
  exact openSegment_subset_ball_of_ne (mem_closedBall.mpr ha.le)
    (mem_closedBall.mpr hb.le) hab hp

end Euclid.BookIII
