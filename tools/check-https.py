#!/usr/bin/env python3
"""Check public TLS and HTTP upgrade behavior without disabling verification."""
import argparse
import http.client
import json
from pathlib import Path
import ssl
from urllib.parse import urlsplit

HOSTS = ('opencollatz.com', 'www.opencollatz.com', 'jakebrusca.dev', 'collatz.jakebrusca.dev')


def check(host):
    result = {'host': host, 'tls_valid': False, 'http_upgrades_to_https': False}
    connection = http.client.HTTPSConnection(host, timeout=10, context=ssl.create_default_context())
    try:
        connection.request('HEAD', '/')
        response = connection.getresponse()
        result.update(tls_valid=True, https_status=response.status,
                      https_location=response.getheader('location'))
    except (OSError, http.client.HTTPException) as error:
        result['tls_error'] = str(error)
    finally:
        connection.close()
    connection = http.client.HTTPConnection(host, timeout=10)
    try:
        connection.request('HEAD', '/')
        response = connection.getresponse()
        location = response.getheader('location', '')
        result.update(http_status=response.status, http_location=location,
                      http_upgrades_to_https=response.status in (301, 302, 307, 308)
                      and urlsplit(location).scheme == 'https')
    except (OSError, http.client.HTTPException) as error:
        result['http_error'] = str(error)
    finally:
        connection.close()
    result['ok'] = result['tls_valid'] and result['http_upgrades_to_https'] and 200 <= result.get('https_status', 0) < 400
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    results = [check(host) for host in HOSTS]
    report = json.dumps({'ok': all(r['ok'] for r in results), 'hosts': results}, indent=2) + '\n'
    if args.output:
        args.output.write_text(report)
    print(report, end='')
    raise SystemExit(0 if all(r['ok'] for r in results) else 1)


if __name__ == '__main__':
    main()
