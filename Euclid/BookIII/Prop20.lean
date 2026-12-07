import Euclid.BookIII.Prop02
import Euclid.BookI.Prop27
import Mathlib.Geometry.Euclidean.Angle.Sphere

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
local instance : Module.Oriented ℝ Plane (Fin 2) := ⟨planeOrientation⟩

/-- Represent an oriented sweep by its angle in [0, 2π). -/
def positiveSweep (θ : Real.Angle) : ℝ :=
  if θ.toReal < 0 then θ.toReal + 2 * π else θ.toReal

private theorem positiveSweep_coe {x : ℝ} (hx : 0 ≤ x) (hmax : x < 2 * π) :
    positiveSweep (x : Real.Angle) = x := by
  by_cases h : x ≤ π
  · rw [positiveSweep, Real.Angle.toReal_coe_eq_self_iff.mpr ⟨by linarith [pi_pos], h⟩,
      if_neg (not_lt.mpr hx)]
  · have he := Real.Angle.toReal_coe_eq_self_sub_two_pi_iff.mpr
        (show x ∈ Set.Ioc π (3 * π) from ⟨lt_of_not_ge h, by linarith [pi_pos]⟩)
    rw [positiveSweep, he, if_pos (by linarith : x - 2 * π < 0)]
    ring

private theorem boundary_triple_noncollinear {o a p b : Plane} {r : ℝ}
    (ha : dist a o = r) (hp : dist p o = r) (hb : dist b o = r)
    (hap : a ≠ p) (hpb : p ≠ b) (hab : a ≠ b) :
    ¬Collinear ℝ ({a,p,b} : Set Plane) := by
  intro h
  let s : Sphere Plane := ⟨o,r⟩
  have ha' : a ∈ s := ha
  have hb' : b ∈ s := hb
  have hmid : Wbtw ℝ a p b := wbtw_of_collinear_of_dist_center_le_radius h ha' hp.le hb' hab
  have hstrict : Sbtw ℝ a p b := ⟨hmid,hap.symm,hpb⟩
  have hseg : p ∈ openSegment ℝ a b := by rw [openSegment_eq_image_lineMap]; exact hstrict.mem_image_Ioo
  exact (prop02 o a b p r ha hb hab hseg).ne hp

/-- The positive sweep of the intercepted arc is twice the inscribed angle. -/
theorem prop20 {o a p b : Plane} {r : ℝ}
    (ha : dist a o = r) (hp : dist p o = r) (hb : dist b o = r)
    (hap : a ≠ p) (hpb : p ≠ b) (hab : a ≠ b) :
    let central := ∡ a o b
    let inscribed := ∡ a p b
    let sweep := if inscribed.sign = 1 then central else -central
    central = (2 : ℤ) • inscribed ∧ positiveSweep sweep = 2 * ∠ a p b := by
  have hcentral : ∡ a o b = (2 : ℤ) • ∡ a p b := by
    have hx : ‖p - o‖ = r := by simpa only [dist_eq_norm] using hp
    have hy : ‖a - o‖ = r := by simpa only [dist_eq_norm] using ha
    have hz : ‖b - o‖ = r := by simpa only [dist_eq_norm] using hb
    have he := planeOrientation.oangle_eq_two_zsmul_oangle_sub_of_norm_eq_real
      (show p - o ≠ a - o from fun h => hap.symm (sub_left_injective h))
      (show p - o ≠ b - o from fun h => hpb (sub_left_injective h)) hx hy hz
    change planeOrientation.oangle (a - o) (b - o) =
      (2 : ℤ) • planeOrientation.oangle (a - p) (b - p)
    rw [show a - p = (a - o) - (p - o) by abel, show b - p = (b - o) - (p - o) by abel]
    exact he
  have hn := boundary_triple_noncollinear ha hp hb hap hpb hab
  have hsign : (∡ a p b).sign ≠ 0 := fun hz => hn (oangle_sign_eq_zero_iff_collinear.mp hz)
  have hmin : 0 ≤ 2 * ∠ a p b := mul_nonneg (by norm_num) (angle_nonneg a p b)
  have hmax : 2 * ∠ a p b < 2 * π := mul_lt_mul_of_pos_left (angle_lt_pi_of_not_collinear hn) (by norm_num)
  change (∡ a o b = (2 : ℤ) • ∡ a p b) ∧
    positiveSweep (if (∡ a p b).sign = 1 then ∡ a o b else -(∡ a o b)) = 2 * ∠ a p b
  refine ⟨hcentral, ?_⟩
  have hz : ((2 : ℤ) • (↑(∠ a p b) : Real.Angle)) = ↑(2 * ∠ a p b) := by
    rw [← Real.Angle.coe_zsmul, zsmul_eq_mul]
    norm_num
  rcases SignType.trichotomy (∡ a p b).sign with hneg | hzero | hpos
  · rw [if_neg (by rw [hneg]; decide), hcentral, oangle_eq_neg_angle_of_sign_eq_neg_one hneg,
      smul_neg, neg_neg, hz]
    exact positiveSweep_coe hmin hmax
  · exact False.elim (hsign hzero)
  · rw [if_pos hpos, hcentral, oangle_eq_angle_of_sign_eq_one hpos, hz]
    exact positiveSweep_coe hmin hmax

end

end Euclid.BookIII
