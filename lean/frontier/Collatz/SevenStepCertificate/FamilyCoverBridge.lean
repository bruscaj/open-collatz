import Collatz.SevenStepCertificate.Basic
import FamilyCoverTheory

/-!
Typed correspondence between the independently defined normalized and signed
seven-step systems. The coordinate change is n = z - 1 + height(phase).
The exported dynamics correspondence assumes z > 0, equivalently signed safety.
The total inverse uses Int.toNat and clamps unsafe inputs to z = 0; no inverse
or dynamics equivalence for those inputs is asserted.
The two original proof implementations and their assumptions are unchanged.
-/
namespace Collatz.SevenStepCertificate.FamilyCoverBridge

def toPhase : Phase → FamilyCoverTheory.Phase
  | .p0 => .p0 | .p1 => .p1 | .p2 => .p2 | .p3 => .p3
  | .p4 => .p4 | .p5 => .p5 | .p6 => .p6

def fromPhase : FamilyCoverTheory.Phase → Phase
  | .p0 => .p0 | .p1 => .p1 | .p2 => .p2 | .p3 => .p3
  | .p4 => .p4 | .p5 => .p5 | .p6 => .p6

def toSigned (s : State) : FamilyCoverTheory.State :=
  (toPhase s.1, physical s.1 s.2)

def toNormalized (s : FamilyCoverTheory.State) : State :=
  (fromPhase s.1, (s.2 + 1 - FamilyCoverTheory.height s.1).toNat)

private theorem phase_roundtrip (p : Phase) : fromPhase (toPhase p) = p := by
  cases p <;> rfl

private theorem signed_phase_roundtrip (p : FamilyCoverTheory.Phase) :
    toPhase (fromPhase p) = p := by
  cases p <;> rfl

private theorem phase_next (p : Phase) :
    toPhase p.next = (toPhase p).next := by
  cases p <;> rfl

private theorem phase_height (p : Phase) :
    FamilyCoverTheory.height (toPhase p) = height p := by
  cases p <;> rfl

private theorem phase_impulse (p : Phase) :
    FamilyCoverTheory.impulse (toPhase p) = impulse p := by
  cases p <;> rfl

/-- Positive normalized states are exactly the safely decoded signed states. -/
theorem toSigned_safe_iff (s : State) :
    FamilyCoverTheory.Safe (toSigned s) ↔ 0 < s.2 := by
  simp only [FamilyCoverTheory.Safe, toSigned, physical, phase_height]
  omega

/-- The normalized inverse of a safe signed state is positive. -/
theorem toNormalized_pos (s : FamilyCoverTheory.State)
    (hs : FamilyCoverTheory.Safe s) : 0 < (toNormalized s).2 := by
  simp only [FamilyCoverTheory.Safe] at hs
  simp only [toNormalized]
  omega

/-- Decoding and then encoding recovers even the boundary normalized state z=0. -/
theorem toNormalized_toSigned (s : State) : toNormalized (toSigned s) = s := by
  rcases s with ⟨p, z⟩
  apply Prod.ext
  · exact phase_roundtrip p
  · simp only [toNormalized, toSigned, physical, phase_height]
    omega

/-- Encoding and decoding is inverse on the safe signed domain. -/
theorem toSigned_toNormalized (s : FamilyCoverTheory.State)
    (hs : FamilyCoverTheory.Safe s) : toSigned (toNormalized s) = s := by
  rcases s with ⟨p, n⟩
  have hh : height (fromPhase p) = FamilyCoverTheory.height p := by
    cases p <;> rfl
  apply Prod.ext
  · exact signed_phase_roundtrip p
  · simp only [FamilyCoverTheory.Safe] at hs
    simp only [toNormalized, toSigned, physical, hh]
    omega

/-- The unsafe signed domain is deliberately clamped to normalized zero. -/
theorem toNormalized_unsafe (s : FamilyCoverTheory.State)
    (hs : ¬ FamilyCoverTheory.Safe s) : (toNormalized s).2 = 0 := by
  simp only [FamilyCoverTheory.Safe] at hs
  simp only [toNormalized]
  omega

/-- One physical step commutes with decoding on positive normalized states. -/
theorem toSigned_next (s : State) (hs : 0 < s.2) :
    toSigned (next s) = FamilyCoverTheory.step (toSigned s) := by
  apply Prod.ext
  · exact phase_next s.1
  · change physical s.1.next (update s.1 s.2) =
      FamilyCoverTheory.shortcut (physical s.1 s.2) +
        FamilyCoverTheory.impulse (toPhase s.1)
    rw [phase_impulse]
    exact update_faithful s.1 hs

/-- Every iterate, with the same clock, commutes with the typed conversion. -/
theorem toSigned_run (s : State) (hs : 0 < s.2) (k : Nat) :
    toSigned (run s k) = FamilyCoverTheory.run (toSigned s) k := by
  induction k generalizing s with
  | zero => rfl
  | succ k ih =>
    simpa only [run, FamilyCoverTheory.run, toSigned_next s hs] using
      ih (next s) (update_pos s.1 hs)

/-- The inverse commutes with every iterate on the safe signed domain. -/
theorem toNormalized_run (s : FamilyCoverTheory.State)
    (hs : FamilyCoverTheory.Safe s) (k : Nat) :
    toNormalized (FamilyCoverTheory.run s k) = run (toNormalized s) k := by
  have h := congrArg toNormalized
    (toSigned_run (toNormalized s) (toNormalized_pos s hs) k)
  simpa only [toNormalized_toSigned, toSigned_toNormalized s hs] using h.symm

/-- Meetings at unequal clocks transfer in both directions, with phase retained. -/
theorem coalescence_iff (s t : State) (hs : 0 < s.2) (ht : 0 < t.2)
    (a b : Nat) :
    FamilyCoverTheory.run (toSigned s) a = FamilyCoverTheory.run (toSigned t) b ↔
      run s a = run t b := by
  rw [← toSigned_run s hs a, ← toSigned_run t ht b]
  constructor
  · intro h
    simpa only [toNormalized_toSigned] using congrArg toNormalized h
  · intro h
    exact congrArg toSigned h

/-- The two phase-indexed cycles are the same under the coordinate conversion. -/
theorem toSigned_onCycle_iff (s : State) :
    FamilyCoverTheory.OnCycle (toSigned s) ↔ OnCycle s := by
  rcases s with ⟨p, z⟩
  cases p <;>
    simp only [FamilyCoverTheory.OnCycle, OnCycle, toSigned, physical,
      toPhase, height, FamilyCoverTheory.cycleValue, cycleValue] <;> omega

/-- Capture is equivalent; this transfers an existing capture proof, not capture itself. -/
theorem captured_iff (s : State) (hs : 0 < s.2) :
    Captured s ↔ FamilyCoverTheory.Captured (toSigned s) := by
  constructor
  · rintro ⟨k, hk⟩
    refine ⟨k, ?_⟩
    rw [← toSigned_run s hs k]
    exact (toSigned_onCycle_iff (run s k)).mpr hk
  · rintro ⟨k, hk⟩
    refine ⟨k, ?_⟩
    apply (toSigned_onCycle_iff (run s k)).mp
    rwa [toSigned_run s hs k]

/-- Equivalent capture statement starting from a safe signed state. -/
theorem signed_captured_iff (s : FamilyCoverTheory.State)
    (hs : FamilyCoverTheory.Safe s) :
    FamilyCoverTheory.Captured s ↔ Captured (toNormalized s) := by
  simpa only [toSigned_toNormalized s hs] using
    (captured_iff (toNormalized s) (toNormalized_pos s hs)).symm

end Collatz.SevenStepCertificate.FamilyCoverBridge
