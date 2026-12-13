import Collatz.SevenStepCertificate.B1ComplementWitness

/-! A mixed-ternary B1 descent inside the residue-19 complement.

The source parameter `384*n+147` meets the smaller B1 parameter
`128*n+49 = (384*n+147)/3` after seven ticks, at the same phase and
normalized value. This is a whole-ray identity for every natural parameter,
including zero. It supplies progress, not unconditional capture.
-/
namespace Collatz.SevenStepCertificate

theorem b1_ternary_escape_source (n : Nat) :
    run (.p1,6*(384*n+147)) 7 = (.p1,1458*n+561) := by
  have h0 : next (.p1,6*(384*n+147)) = (.p2,3456*n+1323) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h1 : next (.p2,3456*n+1323) = (.p3,1728*n+662) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h2 : next (.p3,1728*n+662) = (.p4,864*n+331) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, T]; split <;> omega
  have h3 : next (.p4,864*n+331) = (.p5,432*n+166) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h4 : next (.p5,432*n+166) = (.p6,648*n+249) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h5 : next (.p6,648*n+249) = (.p0,972*n+374) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, T]; split <;> omega
  have h6 : next (.p0,972*n+374) = (.p1,1458*n+561) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  simp only [run, h0, h1, h2, h3, h4, h5, h6]

theorem b1_ternary_escape_partner (n : Nat) :
    run (.p1,6*(128*n+49)) 7 = (.p1,1458*n+561) := by
  have h0 : next (.p1,6*(128*n+49)) = (.p2,1152*n+441) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h1 : next (.p2,1152*n+441) = (.p3,576*n+221) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h2 : next (.p3,576*n+221) = (.p4,864*n+332) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, T]; split <;> omega
  have h3 : next (.p4,864*n+332) = (.p5,1296*n+498) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h4 : next (.p5,1296*n+498) = (.p6,1944*n+747) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h5 : next (.p6,1944*n+747) = (.p0,2916*n+1121) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, T]; split <;> omega
  have h6 : next (.p0,2916*n+1121) = (.p1,1458*n+561) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  simp only [run, h0, h1, h2, h3, h4, h5, h6]

/-- Both seven-tick clocks meet at the complete same phased state. -/
theorem b1_ternary_escape_merger (n : Nat) :
    run (.p1,6*(384*n+147)) 7 = run (.p1,6*(128*n+49)) 7 := by
  rw [b1_ternary_escape_source, b1_ternary_escape_partner]

/-- The partner is positive and smaller in the original B1 parameter. -/
theorem b1_ternary_escape_progress (n : Nat) :
    B1SelfProgress (384*n+147) := by
  right
  exact ⟨128*n+49,7,7,by omega,by omega,b1_ternary_escape_merger n⟩

/-- Every multiple of three in residue 19 modulo 128 has this self-progress. -/
theorem b1_ternary_escape_residue_progress (t : Nat)
    (residue : t % 128 = 19) (ternary : t % 3 = 0) :
    B1SelfProgress t := by
  have shape : t = 384*(t/384)+147 := by omega
  rw [shape]
  exact b1_ternary_escape_progress (t/384)

/-- This additional progress lies outside the five original certified guards. -/
theorem b1_ternary_escape_outside_self_certified (n : Nat) :
    ¬ B1SelfCertified (384*n+147) :=
  b1_residue_19_not_self_certified (384*n+147) (by omega)

end Collatz.SevenStepCertificate
