import Collatz.SevenStepCertificate.B1FinalObligation

/-! A whole arithmetic progression outside the current sufficient B1 guards.
This is complement membership only, not a statement of noncapture. -/
namespace Collatz.SevenStepCertificate

private theorem positive_binary_parameter_even (k q : Nat) (hk : 0 < k) :
    (2^k*q) % 2 = 0 := by
  cases k with
  | zero => omega
  | succ k => simp [Nat.pow_succ, Nat.mul_mod]

/-- Every B1 parameter congruent to 19 modulo 128 is outside all five
currently certified guard types. Its capture remains a separate question. -/
theorem b1_residue_19_not_self_certified (t : Nat) (residue : t % 128 = 19) :
    ¬ B1SelfCertified t := by
  intro certified
  rcases certified with ⟨div,k,q,eq,guard⟩ | ⟨div,h,q,eq,terminal⟩ |
    ⟨v,eq⟩ | direct | repayment
  · have properties := b1_guard_properties (k%14) (q%4) guard
    have positive : 0 < k := by omega
    have even := positive_binary_parameter_even k q positive
    rw [← eq] at even
    omega
  · have even := positive_binary_parameter_even (14*h+6) q (by omega)
    rw [← eq] at even
    omega
  · omega
  · unfold B1DirectGuard at direct
    omega
  · have source := b1_repayment_source_residue t repayment
    omega

/-- An explicit infinite progression retained by the final B1 obligation. -/
theorem b1_complement_witness_19 (v : Nat) :
    ¬ B1SelfCertified (128*v+19) :=
  b1_residue_19_not_self_certified (128*v+19) (by omega)

/-! Two-clock descent within the residue-19 complement.

Represent a phased ray by (p, a, b), standing for (p, a*n+b) for every n.
The slope must be even at each update. This keeps the branch independent
of n, including at n = 0. -/

private def b1RayFactor (p : Phase) (b : Nat) : Nat :=
  match p with
  | .p3 | .p6 => if b % 2 = 0 then 1 else 3
  | _ => if b % 2 = 0 then 3 else 1

private theorem b1_update_ray (p : Phase) (a b n : Nat) (h : a % 2 = 0) :
    update p (a*n+b) = (b1RayFactor p b * (a/2))*n + update p b := by
  have e : a*n = 2*(a/2*n) := by
    rw [← Nat.mul_assoc, show 2*(a/2) = a by omega]
  rw [e, Nat.mul_assoc]
  cases p <;> simp only [update, b1RayFactor, T, U] <;> split <;> split <;> omega

private def b1RayRun (p : Phase) (a b : Nat) : Nat → Option (Phase × Nat × Nat)
  | 0 => some (p,a,b)
  | k+1 => if a % 2 = 0 then
      b1RayRun p.next (b1RayFactor p b * (a/2)) (update p b) k
    else none

private theorem b1_ray_run_sound (p : Phase) (a b k n : Nat) (z : Phase × Nat × Nat)
    (h : b1RayRun p a b k = some z) :
    run (p,a*n+b) k = (z.1,z.2.1*n+z.2.2) := by
  induction k generalizing p a b with
  | zero =>
    simp only [b1RayRun, Option.some.injEq] at h
    subst z
    rfl
  | succ k ih =>
    rw [b1RayRun] at h
    split at h
    · rename_i even
      rw [run]
      change run (p.next,update p (a*n+b)) k = _
      rw [b1_update_ray p a b n even]
      exact ih _ _ _ h
    · contradiction

/-- A row (i,c,d,k) compares the B1 launches with parameters
16384*n + 128*i + 19 and c*n + d at clocks 15 and k respectively. -/
def b1Lift19Rows : List (Nat × Nat × Nat × Nat) :=
  [
    (2,1152,19,8), (3,2187,54,1), (7,729,41,1), (9,6561,470,1),
    (10,6561,521,1), (11,2187,191,1), (13,2187,225,1), (15,243,29,1),
    (18,16384,2319,15), (19,3456,517,8), (21,2187,362,1), (22,6561,1136,1),
    (23,729,132,1), (25,2187,430,1), (26,2187,447,1), (27,3456,733,8),
    (29,3456,787,8), (31,384,93,8), (33,6561,1700,1), (34,2187,584,1),
    (35,3456,949,8), (36,2187,618,1), (37,10368,3011,8), (38,2187,652,1),
    (43,729,246,1), (46,6561,2366,1), (47,729,269,1), (49,6561,2520,1),
    (50,16384,6415,15), (51,3456,1381,8), (53,729,303,1), (54,10368,4387,8),
    (55,81,35,1), (58,10368,4711,8), (59,729,337,1), (62,6561,3186,1),
    (63,243,120,1), (66,729,377,1), (67,3456,1813,8), (68,6561,3494,1),
    (69,729,394,1), (74,10368,6007,8), (75,3456,2029,8), (79,384,237,8),
    (82,729,468,1), (83,2187,1421,1), (84,2187,1438,1), (85,10368,6899,8),
    (90,3456,2434,8), (91,3456,2461,8), (92,6561,4724,1), (93,2187,1592,1),
    (94,16384,12047,15), (95,16384,12175,15), (96,6561,4929,1), (98,16384,12559,15),
    (99,3456,2677,8), (103,2187,1763,1), (105,2187,1797,1), (106,2187,1814,1),
    (107,3456,2893,8), (108,6561,5544,1), (109,3456,2947,8), (110,16384,14095,15),
    (111,16384,14223,15), (112,6561,5749,1), (114,1152,1027,8), (115,6561,5903,1),
    (117,3456,3164,8), (118,2187,2019,1), (122,243,232,1), (123,3456,3325,8),
    (125,6561,6416,1), (127,10368,10299,8)
  ]

private def b1Lift19Check (r : Nat × Nat × Nat × Nat) : Bool :=
  let (i,c,d,k) := r
  decide (i < 128 ∧ c ≤ 16384 ∧ 0 < d ∧ d < 128*i+19 ∧ (k = 1 ∨ k = 8 ∨ k = 15)) &&
    match b1RayRun .p1 (6*16384) (6*(128*i+19)) 15 with
    | none => false
    | some z => decide (b1RayRun .p1 (6*c) (6*d) k = some z)

/-- There are 74 different lifts modulo 16384. Each row is checked over
its full affine domain by reduction in the kernel. -/
theorem b1_lift19_count :
    b1Lift19Rows.length = 74 ∧ (b1Lift19Rows.map Prod.fst).Nodup ∧
    b1Lift19Rows.all (fun r => decide (r.1 < 128)) = true := by
  decide +kernel

private theorem b1_lift19_checked : b1Lift19Rows.all b1Lift19Check = true := by
  decide +kernel

/-- The indicated lifts lie outside all five original guards. -/
def B1Lift19Guard (t : Nat) : Prop :=
  ∃ i c d k n, (i,c,d,k) ∈ b1Lift19Rows ∧ t = 16384*n + (128*i+19)

/-- The target clock is one, eight or fifteen. In each case we reach the same
phased state and the partner is smaller in the original B1 parameter. -/
theorem b1_lift19_meeting (i c d k n : Nat) (h : (i,c,d,k) ∈ b1Lift19Rows) :
    (k = 1 ∨ k = 8 ∨ k = 15) ∧ 0 < c*n+d ∧ c*n+d < 16384*n + (128*i+19) ∧
    run (.p1,6*(16384*n + (128*i+19))) 15 = run (.p1,6*(c*n+d)) k := by
  have chk := List.all_eq_true.mp b1_lift19_checked _ h
  simp only [b1Lift19Check, Bool.and_eq_true, decide_eq_true_eq] at chk
  obtain ⟨⟨_,hc,hd,hs,hk⟩, chk⟩ := chk
  have hm := Nat.mul_le_mul_right n hc
  refine ⟨hk, by omega, by omega, ?_⟩
  cases e : b1RayRun .p1 (6*16384) (6*(128*i+19)) 15 with
  | none => simp [e] at chk
  | some z =>
    have f : b1RayRun .p1 (6*c) (6*d) k = some z := by simpa [e] using chk
    rw [Nat.mul_add, ← Nat.mul_assoc, Nat.mul_add 6 (c*n), ← Nat.mul_assoc 6 c n]
    exact (b1_ray_run_sound _ _ _ _ n z e).trans (b1_ray_run_sound _ _ _ _ n z f).symm

theorem b1_lift19_progress (t : Nat) (h : B1Lift19Guard t) :
    ¬ B1SelfCertified t ∧ B1SelfProgress t := by
  obtain ⟨i,c,d,k,n,mem,rfl⟩ := h
  obtain ⟨_,pos,lt,meet⟩ := b1_lift19_meeting i c d k n mem
  exact ⟨b1_residue_19_not_self_certified _ (by omega), Or.inr ⟨c*n+d,15,k,pos,lt,meet⟩⟩

/-- Reduce global capture to the complement of both the original guard
and the new lifts, without assuming capture of any larger B1 launch. -/
theorem global_capture_iff_b1_lift19_remainder :
    (∀ p z, 0 < z → Captured (p,z)) ↔
    (∀ t, 0 < t → ¬ B1SelfCertified t → ¬ B1Lift19Guard t → Captured (.p1,6*t)) := by
  constructor
  · intro h t ht _ _
    exact h .p1 (6*t) (by omega)
  intro remaining
  apply global_capture_of_final_obligation
  have all : ∀ t, 0 < t → Captured (.p1,6*t) := by
    intro t
    induction t using Nat.strongRecOn with
    | ind t ih =>
      intro ht
      classical
      by_cases hx : B1SelfCertified t ∨ B1Lift19Guard t
      · have progress : B1SelfProgress t := hx.elim
          (b1_self_certified_progress t ht) (fun h => (b1_lift19_progress t h).2)
        rcases progress with captured | ⟨s,a,b,hs,hlt,meet⟩
        · exact captured
        · exact captured_of_coalescence _ _ a b meet (ih s hlt hs)
      · exact remaining t ht (fun h => hx (.inl h)) (fun h => hx (.inr h))
  exact fun t ht _ => all t ht

end Collatz.SevenStepCertificate
