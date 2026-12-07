import {test, expect} from "@playwright/test";
import {renderCatalogue} from "../tools/build-counterexample-catalogue.mjs";
test("counterexample catalogue renders source fields, filters, deep links and mobile layout", async ({page}) => {
  const errors=[];
  page.on("pageerror", e=>errors.push(e.message));
  await page.setViewportSize({width:390,height:844});
  await page.goto("counterexamples.html#K02");
  await expect(page.locator("#K02")).toBeVisible();
  await expect(page.getByRole("combobox",{name:"Research track",exact:true})).toBeVisible();
  await expect(page.getByRole("combobox",{name:"Historical coverage disposition",exact:true})).toBeVisible();
  const rows=page.locator(".catalogue-target");
  const total=await rows.count();
  expect(total).toBe(139);
  await expect(page.locator(".catalogue-track")).toHaveCount(12);
  await expect(page.locator("#snapshot-status")).toContainText(/Review preview|Source snapshot/);
  await expect(page.locator("#catalogue-count")).toHaveText(total+" of "+total+" target families.");
  await page.getByRole("combobox",{name:"Research track",exact:true}).selectOption("GP");
  await expect(page.locator("#GP04")).toBeVisible();
  await expect(page.locator("#K02")).toBeHidden();
  await page.getByRole("combobox",{name:"Historical coverage disposition",exact:true}).selectOption("open");
  expect(await page.locator('.catalogue-target:not([hidden])').count()).toBeGreaterThan(0);
  expect(await page.locator('.catalogue-target:not([hidden]):not([data-axis="GP"][data-disposition="open"])').count()).toBe(0);
  await page.getByLabel("Search IDs, statements, evidence or gaps").fill("no-such-target-987");
  await expect(page.locator("#catalogue-count")).toContainText("No matching targets");
  await page.getByRole("button",{name:"Clear filters"}).click();
  await expect(page.locator("#target-search")).toBeFocused();
  await expect(page.locator("#K02")).toBeVisible();
  await page.getByRole("combobox",{name:"Research track",exact:true}).selectOption("GP");
  await page.evaluate(()=>{location.hash="DY08"});
  await expect(page.locator("#DY08")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});
test("no-JavaScript catalogue has every source target and works from Research", async ({browser,baseURL}) => {
  const context=await browser.newContext({javaScriptEnabled:false,baseURL});
  try {
    const page=await context.newPage();
    await page.goto("index.html");
    await expect(page.getByRole("link",{name:"Counterexample research catalogue",exact:false})).toHaveAttribute("href","counterexamples.html");
    await page.goto("research.html");
    await page.getByRole("link",{name:/Browse the counterexample target catalogue/}).click();
    await expect(page.locator("#K02")).toBeVisible();
    await expect(page.locator("#catalogue-filters")).toBeHidden();
    const ids=await page.locator(".catalogue-target").evaluateAll(nodes=>nodes.map(n=>n.id));
    expect(ids.length).toBe(139);
    expect(new Set(ids).size).toBe(ids.length);
    await expect(page.locator("#K02 .catalogue-gap")).not.toBeEmpty();
  } finally { await context.close(); }
});
test("counterexample generator rejects incomplete joins and escapes source text", () => {
  const a={version:"test",source:"LEADERBOARD.md",source_revision:"a",targets:[{id:"K02",axis:"K",target:"<img src=x onerror=alert(1)>",evidence_and_status:"O"}]};
  const b={date:"2026-12-06",source_revision:"a",source_index:"TARGET_INDEX.json",targets:[{id:"K02",disposition:"open",source:"test",remaining_capability:"gap"}]};
  const pin="a".repeat(40);
  expect(renderCatalogue(a,b,pin,true)).toContain("&lt;img src=x");
  expect(renderCatalogue(a,b,pin,true)).not.toContain("<img src=x");
  expect(()=>renderCatalogue(a,{...b,targets:[]},pin,true)).toThrow();
  expect(()=>renderCatalogue({...a,targets:[...a.targets,...a.targets]},b,pin,true)).toThrow();
  expect(()=>renderCatalogue(a,{...b,source_revision:"b"},pin,true)).toThrow();
});
