import Collatz.SevenStepCertificate.Basic
namespace Collatz.SevenStepCertificate

theorem phase_two_shrink_lap (q : Nat) :
    run (.p2, 128*q+19) 7 = (.p2, q+1) := by
  have h0 : next (.p2, 128*q+19) = (.p3, 64*q+10) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h1 : next (.p3, 64*q+10) = (.p4, 32*q+5) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, T]; split <;> omega
  have h2 : next (.p4, 32*q+5) = (.p5, 16*q+3) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h3 : next (.p5, 16*q+3) = (.p6, 8*q+2) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h4 : next (.p6, 8*q+2) = (.p0, 4*q+1) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, T]; split <;> omega
  have h5 : next (.p0, 4*q+1) = (.p1, 2*q+1) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  have h6 : next (.p1, 2*q+1) = (.p2, q+1) := by
    apply Prod.ext
    · rfl
    · simp only [next, update, U]; split <;> omega
  simp only [run, h0, h1, h2, h3, h4, h5, h6]
#print axioms phase_two_shrink_lap
end Collatz.SevenStepCertificate
