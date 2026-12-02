#!/usr/bin/env python3
"""Opt-in volunteer client. GitHub CLI handles authentication; Docker runs compute."""
import argparse
import base64
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import tarfile
import time
import uuid

from policy import active, task_digest, validate_catalog, dependencies_ready

REPOSITORY = 'bruscaj/open-collatz'
HERE = Path(__file__).resolve().parent


def gh(endpoint, payload=None):
    command = ['gh', 'api', endpoint]
    if payload is not None:
        command += ['--method', 'POST', '--input', '-']
    result = subprocess.run(command, input=json.dumps(payload) if payload is not None else None,
                            text=True, capture_output=True, check=True)
    return json.loads(result.stdout)


def read_state():
    payload = gh(f'repos/{REPOSITORY}/contents/queue.json?ref=volunteer-state')
    return json.loads(base64.b64decode(payload['content']))


def read_catalog():
    payload = gh(f'repos/{REPOSITORY}/contents/scripts/volunteer/tasks.json')
    return validate_catalog(json.loads(base64.b64decode(payload['content'])))


def commands(task):
    # No shell, paths or executable instructions are accepted from issue comments.
    # Adding a task runner requires reviewed source changes here.
    if task['runner'] == 'pair-transition':
        code = ("import runpy\nn=runpy.run_path('certificates/frontier/paired_recurrence/verify.py')"
                "['transition_audit']()\nprint(n)\n"
                "if n != 12166:\n    raise ValueError('unexpected transition count')\n")
        return ['python3', '-c', code]
    if task['runner'] == 'lean-release':
        return ['python3', 'lean/verify.py', '--check-inventory', 'lean/inventory.json',
                '--output', '/output/lean-report.json',
                '--toolchain-419', '/opt/lean419', '--toolchain-424', '/opt/lean424']
    raise ValueError('Agent tasks export a brief; they are not automatically executed.')


def prepare_snapshot(repo, source, destination):
    revision = subprocess.check_output(['git', '-C', str(repo), 'rev-parse', '--verify', source + '^{commit}'], text=True).strip()
    if revision != source:
        raise ValueError('Source commit mismatch')
    archive = subprocess.check_output(['git', '-C', str(repo), 'archive', '--format=tar', source])
    destination.mkdir()
    with tarfile.open(fileobj=io.BytesIO(archive)) as data:
        data.extractall(destination, filter='data')


def docker_command(task, image, source, output, cpus, memory, name, seconds=1800):
    if not re.fullmatch(r'(?:[a-zA-Z0-9./:_-]+@)?sha256:[a-f0-9]{64}', image):
        raise ValueError('Use a reviewed, locally available image pinned by sha256 digest')
    return ['docker', 'run', '--rm', '--pull', 'never', '--name', name,
            '--network', 'none', '--user', f'{os.getuid()}:{os.getgid()}',
            '--cpus', str(cpus), '--memory', f'{memory}m',
            '--memory-swap', f'{memory}m', '--pids-limit', '256', '--cap-drop', 'ALL',
            '--security-opt', 'no-new-privileges', '--read-only',
            '--tmpfs', '/tmp:rw,nosuid,nodev,size=2g',
            '--mount', f'type=bind,src={source},dst=/work,readonly',
            '--mount', f'type=bind,src={output},dst=/output',
            '--workdir', '/work', '--env', 'PYTHONDONTWRITEBYTECODE=1', '--env', 'HOME=/tmp',
            image, 'timeout', '--signal=TERM', '--kill-after=10s', f'{max(1, int(seconds))}s', *commands(task)]


def run_task(args, catalog):
    task = next(t for t in catalog['tasks'] if t['id'] == args.task)
    source_repo, output = args.repo.resolve(), args.output.resolve()
    if output.exists() or output.is_relative_to(source_repo):
        raise ValueError('Output must be a new directory outside the checkout')
    if ',' in str(output) or ',' in str(source_repo):
        raise ValueError('Docker bind paths must not contain commas')
    if not (1 <= args.minutes <= 120 and 0.25 <= args.cpus <= 16 and 128 <= args.memory_mb <= 32768):
        raise ValueError('Invalid resource limit')
    if args.minutes < task['minutes'] or args.memory_mb < task['memory_mb']:
        raise ValueError('This task exceeds your advertised resource budget')
    if task['kind'] == 'agent':
        print(f'Task: {task["id"]}\nBaseline: {task["source"]}\nIssue: https://github.com/{REPOSITORY}/issues/{task["issue"]}')
        print(task['brief'] + '\nAcceptance: ' + task['acceptance'])
        print('Read AGENTS.md and the live issue first. Reproduce this historical baseline separately; base new research edits on current main. Use your chosen agent in local-only mode, save a handoff and stop at your budget or lease expiry. Agent review is not human review.')
        return
    command = docker_command(task, args.image or '', output / 'source', output / 'results',
                             args.cpus, args.memory_mb, 'oc-volunteer-' + uuid.uuid4().hex[:16], args.minutes * 60)
    print(json.dumps(dict(task=task['id'], source=task['source'], acceptance=task['acceptance'],
                         command=command, minutes=args.minutes), indent=2))
    if not args.execute:
        print('Preview only. No reservation, container or model is started.')
        return
    current = {t['id']: t for t in read_catalog()['tasks']}
    if (task['id'] not in current or current[task['id']]['status'] != 'ready'
        or task_digest(current[task['id']]) != task_digest(task)):
        raise ValueError('Task changed or was withdrawn; refresh the reviewed catalogue')
    state = read_state()
    if not dependencies_ready(task, current, state['tasks']):
        raise ValueError('A prerequisite was reopened or changed; stop and request review')
    owner = gh('user')['login'].lower()
    record = state['tasks'].get(task['id'], {})
    if (not active(record, time.time()) or record.get('owner') != owner
        or record.get('lease') != args.lease or record.get('task_digest') != task_digest(task)):
        raise ValueError('No current matching reservation. Refresh checkout and request status.')
    # Fail before creating files if Docker/image is unavailable. Never pull implicitly.
    subprocess.run(['docker', 'image', 'inspect', args.image], check=True, stdout=subprocess.DEVNULL)
    output.mkdir(parents=True)
    prepare_snapshot(source_repo, task['source'], output / 'source')
    results = output / 'results'
    results.mkdir()
    started = time.time()
    timeout = min(args.minutes * 60, record['expires'] - started - 60)
    if timeout <= 0:
        raise ValueError('Reservation is expiring; renew before executing')
    command = docker_command(task, args.image, output / 'source', results, args.cpus,
                             args.memory_mb, command[command.index('--name') + 1], timeout)
    receipt = dict(schema=1, task=task['id'], task_digest=task_digest(task), source=task['source'],
                   owner=owner, lease=args.lease, image=args.image, command=command,
                   started=started, status='interrupted', cpu_limit=args.cpus,
                   memory_mb=args.memory_mb, timeout_seconds=timeout,
                   evidence='unreviewed reproduction; not independent kernel replay or human review')
    receipt_path = output / 'receipt.json'
    receipt_path.write_text(json.dumps(receipt, indent=2) + '\n')
    try:
        with (output / 'output.log').open('wb') as log:
            result = subprocess.run(command, stdout=log, stderr=subprocess.STDOUT, timeout=timeout + 15)
        receipt.update(exit_code=result.returncode,
                       status=('check-passed-unreviewed' if result.returncode == 0 else
                               'timed-out' if result.returncode == 124 else 'check-failed'))
    except subprocess.TimeoutExpired:
        receipt['status'] = 'timed-out'
    finally:
        # Kill by unique container name even when the Docker client is interrupted.
        try:
            subprocess.run(['docker', 'rm', '-f', command[command.index('--name') + 1]],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=15)
        finally:
            receipt['elapsed_seconds'] = time.time() - started
            log = output / 'output.log'
            if log.exists():
                receipt['log_sha256'] = hashlib.sha256(log.read_bytes()).hexdigest()
            receipt_path.write_text(json.dumps(receipt, indent=2) + '\n')
    print(f'Review {receipt_path}; no result was published.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='operation', required=True)
    sub.add_parser('list')
    status = sub.add_parser('status')
    status.add_argument('--request', help='GitHub request comment ID')
    request = sub.add_parser('request')
    request.add_argument('command', help='A quoted /oc command; publication is opt-in')
    request.add_argument('--issue', type=int, required=True, help='Maintainer-designated coordination issue')
    request.add_argument('--publish', action='store_true')
    run = sub.add_parser('run')
    run.add_argument('--task', required=True)
    run.add_argument('--lease')
    run.add_argument('--repo', type=Path, default=HERE.parents[1])
    run.add_argument('--output', type=Path, required=True)
    run.add_argument('--image')
    run.add_argument('--minutes', type=int, default=30)
    run.add_argument('--memory-mb', type=int, default=512)
    run.add_argument('--cpus', type=float, default=1)
    run.add_argument('--execute', action='store_true')
    args = parser.parse_args()
    catalog = validate_catalog(json.loads((HERE / 'tasks.json').read_text()))
    if args.operation == 'list':
        for task in catalog['tasks']:
            print(f'{task["id"]}: {task["kind"]}, {task["minutes"]}min, {task["memory_mb"]}MB; {task["status"]}')
        print('Local catalogue only; use status for reservations and review decisions.')
    elif args.operation == 'status':
        state = read_state()
        print(json.dumps(state['requests'].get(args.request, {'message': 'Request not processed yet'})
                         if args.request else state['tasks'], indent=2))
    elif args.operation == 'request':
        if len(args.command) > 400 or '\n' in args.command or not args.command.startswith('/oc '):
            parser.error('Supply one short /oc command')
        if not args.publish:
            print(f'Preview: issue #{args.issue}: {args.command}\nAdd --publish to post this request.')
            return
        response = gh(f'repos/{REPOSITORY}/issues/{args.issue}/comments', {'body': args.command})
        print(json.dumps({'request': str(response['id']), 'url': response['html_url']}, indent=2))
        print('Wait for the queue response before starting; no reservation is implied by posting.')
    elif args.operation == 'run':
        run_task(args, catalog)


if __name__ == '__main__':
    try:
        main()
    except (ValueError, StopIteration) as error:
        raise SystemExit(str(error) or 'Unknown task ID; refresh the reviewed catalogue.')
    except (subprocess.CalledProcessError, FileNotFoundError):
        raise SystemExit('Required tool, image or GitHub state unavailable. Check setup and pilot activation; no result was accepted.')
