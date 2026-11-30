# Local-agent contribution trial

- Branch: `contribution/ollama-validation-20261129`.
- Base: `4546e26` (public main).
- Task: issue #5, independent one-step paired recurrence example.
- Runtime: OpenCode 2.4.3, Ollama 0.20.5, cached qwen3:1.7b (Q4_K_M).
- Status: setup complete; read-only file-access smoke test next.
- No cloud credentials or paid inference used. This small cached model has a
  40,960-token maximum context, below Ollama's recommended 64k for OpenCode.
  This trial does not validate the guide's larger qwen3.5:9b model.
- The agent has no shell, publication, external-directory or subagent permission.
  Any proposed computation will be inspected and run separately by the reviewer.
- Outputs are experimental, not Lean proofs or independent human review.
