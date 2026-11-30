# Local-agent contribution trial

- Branch: `contribution/ollama-validation-20261129`.
- Base: `4546e26` (public main).
- Task: issue #5, independent one-step paired recurrence example.
- Runtime: OpenCode 2.4.3, Ollama 0.20.5, cached qwen3:1.7b (Q4_K_M).
- Status: read-only smoke test in progress; successful `read` tool access to README.md observed.
- Reviewer reproduced the baseline on this branch: **12166**.
- Ollama reports CPU inference with a 4096-token active context. The model is
  substantially slower than a hosted agent; this is an observed setup limitation.
- No cloud credentials or paid inference used. This small cached model has a
  40,960-token maximum context, below Ollama's recommended 64k for OpenCode.
  This trial does not validate the guide's larger qwen3.5:9b model.
- The agent has no shell, publication, external-directory or subagent permission.
  Any proposed computation will be inspected and run separately by the reviewer.
- Outputs are experimental, not Lean proofs or independent human review.

## Checkpoints

1. Read tool accessed README.md successfully. The CPU-only smoke run was stopped
   after roughly three minutes without a final summary; this is a partial pass.
2. Created `open-collatz-trial:latest` from cached weights, with an 8192-token
   context and 1200-token generation limit. No model download.
3. The first task launch omitted `:latest` and returned `provider.no-route`.
   Retried using the exact tag. Raw event receipts are retained as gzip files.
4. Contribution task: derive both phase-zero parity cases at e=1,b=-1 directly
   from the normalized map. Candidate write permission is limited to one note.
