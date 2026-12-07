import Euclid.BookI.Prop45

namespace Euclid.BookI

local notation "form" => planeOrientation.areaForm

private theorem wedge_shift (o p q : Plane) :
    form (p-o) (q-o) = form p q + form o p - form o q := by
  simp only [map_sub,LinearMap.sub_apply,Orientation.areaForm_apply_self,sub_zero]
  rw [planeOrientation.areaForm_swap p o]
  ring

private theorem shift_path (o p q : Plane) (tail : List Plane) :
    ((p::tail).zipWith (fun x y => form (x-o) (y-o)) (tail++[q])).sum =
      ((p::tail).zipWith (fun x y => form x y) (tail++[q])).sum + form o p - form o q := by
  induction tail generalizing p with
  | nil => simpa using wedge_shift o p q
  | cons x xs ih =>
    simp only [List.cons_append,List.zipWith_cons_cons,List.sum_cons]
    rw [ih,wedge_shift]
    ring

/-- For every cyclic boundary, the signed fan about any center computes its shoelace area. -/
theorem polygonArea_fan (o : Plane) (ps : List Plane) :
    polygonArea ps = |(ps.zipWith (fun p q => form (p-o) (q-o)) (ps.rotateLeft 1)).sum| / 2 := by
  cases ps with
  | nil => rfl
  | cons p tail =>
    have hr : (p::tail).rotateLeft 1 = tail ++ [p] := by
      cases tail <;> simp [List.rotateLeft,Nat.mod_eq_of_lt]
    unfold polygonArea
    rw [hr,shift_path]
    simp

private theorem positive_wedges (o : Plane) (xs ys : List Plane)
    (hc : ∀ a ∈ xs.zipWith (fun p q => form (p-o) (q-o)) ys, 0 ≤ a) :
    (xs.zipWith (fun p q => form (p-o) (q-o)) ys).sum / 2 =
      (xs.zipWith (triangleArea o) ys).sum := by
  induction xs generalizing ys with
  | nil => simp
  | cons x xs ih =>
    cases ys with
    | nil => simp
    | cons y ys =>
      have hxy := hc _ (List.mem_cons_self ..)
      have ht := ih ys (fun a ha => hc a (List.mem_cons_of_mem _ ha))
      simp only [List.zipWith_cons_cons,List.sum_cons,add_div,ht]
      unfold triangleArea parallelogramArea
      rw [abs_of_nonneg hxy]

/-- For consistently oriented wedges, the ordinary unsigned triangle areas add. -/
theorem polygonArea_eq_triangle_fan (o : Plane) (ps : List Plane)
    (hc : ∀ a ∈ ps.zipWith (fun p q => planeOrientation.areaForm (p-o) (q-o)) (ps.rotateLeft 1),
      0 ≤ a) :
    polygonArea ps = (ps.zipWith (triangleArea o) (ps.rotateLeft 1)).sum := by
  rw [polygonArea_fan,abs_of_nonneg (List.sum_nonneg hc)]
  exact positive_wedges _ _ _ hc
end Euclid.BookI
