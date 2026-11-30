export async function checkDataFallback(page, base) {
  const report = [];
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.unrouteAll({behavior:"wait"});
  await page.goto(base+"forum.html", {waitUntil:"networkidle"});
  for (const failure of ["rate-limit", "server", "network", "invalid-json", "timeout"]) {
    await page.route("https://api.github.com/**", route => {
      if (failure === "network") return route.abort();
      if (failure === "timeout") return new Promise(resolve => setTimeout(resolve, 6000)).then(() => route.abort().catch(() => {}));
      return route.fulfill({status:failure === "rate-limit" ? 403 : failure === "server" ? 503 : 200, body:failure === "invalid-json" ? "broken JSON" : "{}"});
    });
    await page.route("https://raw.githubusercontent.com/**", route => route.abort());
    for (const file of ["issues", "claims", "pulls", "releases", "index"]) {
      await page.evaluate(() => sessionStorage.clear());
      await page.goto(base + file + ".html");
      await page.waitForFunction(() => document.querySelector("#board-status").textContent.includes("Saved copy from"), {timeout:15000});
      const rows = await page.locator(file === "index" ? "#activity-feed li" : ".board-row").count();
      if (!rows) throw new Error(failure + ": empty " + file);
      await page.waitForLoadState("networkidle");
      report.push({failure,file,rows});
    }
    await page.unroute("https://api.github.com/**");
    await page.unroute("https://raw.githubusercontent.com/**");
  }
  return {report, errors};
}
