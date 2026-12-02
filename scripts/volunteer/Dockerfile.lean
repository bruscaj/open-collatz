# Optional local build: reuses the existing release CI's elan installation method.
# Rebuild explicitly for security updates; use the resulting immutable image ID.
FROM python@sha256:5b5fe805d367f8f5a359ded6ab2652b7f9a206453ee6ee789c0045ba6ec15016
RUN apt-get update && apt-get install -y --no-install-recommends elan ca-certificates git \
    && rm -rf /var/lib/apt/lists/*
ENV ELAN_HOME=/opt/elan
RUN elan toolchain install leanprover/lean4:v4.19.0 \
    && elan toolchain install leanprover/lean4:v4.24.0 \
    && chmod -R a+rX /opt/elan
# Run distributions directly: elan itself may try to update settings at runtime.
RUN ln -s /opt/elan/toolchains/leanprover--lean4---v4.19.0 /opt/lean419 \
    && ln -s /opt/elan/toolchains/leanprover--lean4---v4.24.0 /opt/lean424 \
    && test -x /opt/lean419/bin/lake && test -x /opt/lean424/bin/lake
