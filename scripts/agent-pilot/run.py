#!/usr/bin/env python3
"""Opt-in OpenHands worker. Default is a no-network configuration preview."""
import argparse
import io
import json
import os
from pathlib import Path
import re
import signal
import subprocess
import tarfile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, required=True)
    parser.add_argument('--brief', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--model', required=True)
    parser.add_argument('--image', required=True, help='Compatible OpenHands agent-server image pinned by sha256 digest')
    parser.add_argument('--minutes', type=int, default=30)
    parser.add_argument('--iterations', type=int, default=20)
    parser.add_argument('--dollars', type=float, default=1.0)
    parser.add_argument('--execute', action='store_true')
    args = parser.parse_args()
    if not (1 <= args.minutes <= 120 and 1 <= args.iterations <= 100 and 0 < args.dollars <= 10):
        parser.error('Use 1–120 minutes, 1–100 iterations and a budget above $0 and at most $10.')
    if not re.fullmatch(r'ghcr.io/openhands/agent-server@sha256:[a-f0-9]{64}', args.image):
        parser.error('Pin an official agent-server image by its sha256 digest.')
    repo, output = args.repo.resolve(), args.output.resolve()
    if output.exists() or output.is_relative_to(repo):
        parser.error('Output must be a new directory outside the source checkout.')
    brief = args.brief.read_text()
    head = subprocess.check_output(['git', '-C', str(repo), 'rev-parse', 'HEAD'], text=True).strip()
    plan = dict(base=head, model=args.model, image=args.image, minutes=args.minutes,
                iterations=args.iterations, dollars=args.dollars, output=str(output))
    print(json.dumps(plan, indent=2))
    if not args.execute:
        print('Preview only. No model call, container, publication or output directory created.')
        return
    if not os.environ.get('LLM_API_KEY'):
        parser.error('Set LLM_API_KEY in your environment; never put it in the brief.')
    # Imports remain optional: a preview requires only the Python standard library.
    from openhands.sdk import LLM, Agent, Conversation, Tool
    from openhands.tools.file_editor import FileEditorTool
    from openhands.tools.terminal import TerminalTool
    from openhands.workspace import DockerWorkspace

    archive = subprocess.check_output(['git', '-C', str(repo), 'archive', '--format=tar', head])
    output.mkdir(parents=True)
    workspace = output / 'workspace'
    workspace.mkdir()
    with tarfile.open(fileobj=io.BytesIO(archive)) as source:
        source.extractall(workspace, filter='data')
    (output / 'run.json').write_text(json.dumps(plan, indent=2) + '\n')
    # Only tracked public source is mounted. No host home, .git, credentials or socket.
    def deadline(*_):
        raise TimeoutError('Pilot wall-clock budget reached')
    signal.signal(signal.SIGALRM, deadline)
    signal.alarm(args.minutes * 60)
    status = 'interrupted'
    try:
        with DockerWorkspace(server_image=args.image,
                             volumes=[f'{workspace}:/workspace'], working_dir='/workspace') as sandbox:
            agent = Agent(llm=LLM(model=args.model, api_key=os.environ['LLM_API_KEY']),
                          tools=[Tool(name=TerminalTool.name), Tool(name=FileEditorTool.name)])
            conversation = Conversation(agent=agent, workspace=sandbox,
                                        max_iteration_per_run=args.iterations,
                                        max_budget_per_run=args.dollars)
            conversation.send_message(
                'Read AGENTS.md. Work only on this bounded task in /workspace. '
                'Do not publish, push, claim issues or contact other contributors. '
                'Write HANDOFF.md with commands, evidence, gaps and remaining work. '
                'This is a source snapshot, not a git checkout. Never claim human review.\n\n' + brief)
            conversation.run()
            status = 'run-returned-review-required'
    finally:
        signal.alarm(0)
        (output / 'status.txt').write_text(status + '\n')
        print(f'Review outputs in {workspace}; no result is automatically accepted.')


if __name__ == '__main__':
    main()
