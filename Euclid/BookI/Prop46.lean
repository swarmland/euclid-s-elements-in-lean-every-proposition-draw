import Euclid.BookI.Prop34

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- Area of the square whose first edge is u and whose second edge is
its quarter turn. -/
noncomputable def squareArea (u : Plane) : ℝ :=
  parallelogramArea u (planeOrientation.rightAngleRotation u)

theorem squareArea_eq_norm_sq (u : Plane) : squareArea u = ‖u‖ ^ 2 := by
  simp [squareArea, parallelogramArea]

/-- I.46: the constructed square ABCD has its given side AB, three further
sides of the same length, four right angles and area AB squared. -/
theorem prop46 (a b : Plane) (_hab : a ≠ b) :
    ∃ c d : Plane, dist b c = dist a b ∧ dist c d = dist a b ∧ dist d a = dist a b ∧
      ∠ d a b = π/2 ∧ ∠ a b c = π/2 ∧ ∠ b c d = π/2 ∧ ∠ c d a = π/2 ∧
      parallelogramArea (b-a) (d-a) = dist a b ^ 2 := by
  obtain ⟨u,rfl⟩ : ∃ u : Plane, b = a+u := ⟨b-a, by abel⟩
  let v := planeOrientation.rightAngleRotation u
  refine ⟨a+u+v,a+v,?_⟩
  simp only [dist_eq_norm, EuclideanGeometry.angle, vsub_eq_sub,
    show a-(a+u) = -u by abel, show a+u-(a+u+v) = -v by abel,
    show a+u+v-(a+v) = u by abel, show a+v-(a+u+v) = -u by abel,
    show a+u+v-(a+u) = v by abel, show a-(a+v) = -v by abel,
    add_sub_cancel_left, norm_neg, ← InnerProductGeometry.inner_eq_zero_iff_angle_eq_pi_div_two]
  simp [v, parallelogramArea]

end Euclid.BookI
