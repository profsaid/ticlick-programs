const { open, go } = require('./lib');
(async () => {
  const { browser, page } = await open('leads'); const F = {};
  const pins = () => page.evaluate(() => [...document.querySelectorAll('#page thead th[data-pin]')].map(t => t.innerText.trim()));
  F.pinsBefore = await pins();
  await page.locator('#page [data-act="colSet"]').click(); await page.waitForTimeout(400);
  // rename Email, then Reset
  await page.locator('[data-coldrawer] .col-row', { hasText: 'Email' }).first().locator('[data-crn]').click(); await page.waitForTimeout(250);
  await page.locator('[data-coldrawer] [data-crni]').fill('Mail X'); await page.keyboard.press('Enter'); await page.waitForTimeout(350);
  await page.locator('[data-coldrawer] [data-cr]').click(); await page.waitForTimeout(450);
  await page.screenshot({ path: 'shots/Z_01_after_reset.png' });
  F.afterReset = { pins: await pins(), drawerPinned: await page.evaluate(() => [...document.querySelectorAll('[data-coldrawer] .col-row')].filter(r => r.querySelector('[data-cp][aria-pressed=true]')).map(r => r.innerText.split('\n')[0].trim())), emailHeader: await page.evaluate(() => [...document.querySelectorAll('#page thead th')].map(t => t.innerText.trim()).filter(t => /mail/i.test(t))), footer: await page.evaluate(() => [...document.querySelectorAll('[data-coldrawer] aside > div:last-child button')].map(b => b.innerText.trim())) };
  await page.reload(); await page.waitForTimeout(2300);
  // row opened in side panel: style
  await page.locator('#page tbody tr').nth(1).locator('td.nm-td').click(); await page.waitForTimeout(600);
  F.pvOn = await page.evaluate(() => { const r = document.querySelector('#page tbody tr.pv-on'); return r ? { bg: getComputedStyle(r.children[2]).backgroundColor, bar: getComputedStyle(r.children[0]).boxShadow } : null; });
  await page.locator('#page tbody tr').nth(1).locator('td.nm-td').click(); await page.waitForTimeout(500);
  F.secondClickCloses = await page.evaluate(() => !document.body.classList.contains('pv-shown'));
  // SA profile › Programs Interested ; Reminders › Templates
  await go(page, 'sa/profile', 1300); await page.locator('#page .ptabs-f button, #page [role=tablist] button', { hasText: 'Programs Interested' }).first().click(); await page.waitForTimeout(600);
  F.saProfInterested = await page.evaluate(() => ({ tables: document.querySelectorAll('#page table').length, text: document.querySelector('#page .prof-body')?.innerText.replace(/\s+/g, ' ').slice(0, 200) })); await page.screenshot({ path: 'shots/Z_02_sa_profile_interested.png' });
  await go(page, 'reminders', 1300); await page.locator('#page .tabrow button', { hasText: 'Templates' }).click(); await page.waitForTimeout(600);
  F.remTemplates = await page.evaluate(() => ({ tables: document.querySelectorAll('#page table').length, toolbar: !!document.querySelector('#page input[data-q]'), filter: !!document.querySelector('#page [data-act="filterMenu"]'), text: document.querySelector('#page')?.innerText.replace(/\s+/g, ' ').slice(0, 260) })); await page.screenshot({ path: 'shots/Z_03_reminders_templates.png' });
  console.log(JSON.stringify(F, null, 1)); await browser.close();
})().catch(e => { console.log('FAILED', String(e.message).slice(0, 500)); process.exit(1); });
