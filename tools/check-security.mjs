import assert from 'node:assert/strict';

// Invoke with a Playwright Page and the preview/deployment base URL.
export async function checkSecurity(page, base) {
  await page.goto(new URL('issues.html', base).href);
  await page.waitForFunction(() => typeof renderRecordText === 'function');
  const result = await page.evaluate(async () => {
    window.securityProbe = 0;
    const rendered = renderRecordText('<img src=x onerror="window.securityProbe=1">\n<script>window.securityProbe=2</script>\n[bad](javascript:alert(1))\n[safe](https://github.com/bruscaj/open-collatz)');
    document.body.append(rendered);
    const injected = document.createElement('script');
    injected.textContent = 'window.securityProbe=3';
    document.body.append(injected);
    let blockedFetch = false;
    try { await fetch('https://example.com/security-probe'); }
    catch { blockedFetch = true; }
    await new Promise(resolve => setTimeout(resolve, 100));
    const result = {
      executed: window.securityProbe,
      activeMarkup: rendered.querySelectorAll('script,img').length,
      protocols: [...rendered.querySelectorAll('a')].map(link => link.protocol),
      blockedFetch,
      policy: document.querySelector('meta[http-equiv="Content-Security-Policy"]').content,
      referrer: document.querySelector('meta[name="referrer"]').content,
    };
    rendered.remove();
    injected.remove();
    return result;
  });
  assert.equal(result.executed, 0);
  assert.equal(result.activeMarkup, 0);
  assert.deepEqual(result.protocols, ['https:']);
  assert.equal(result.blockedFetch, true);
  assert.equal(result.referrer, 'no-referrer');
  assert.match(result.policy, /script-src 'self';/);
  return result;
}
