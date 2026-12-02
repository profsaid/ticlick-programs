const { open, go } = require('./lib');
(async () => {
  const { browser, page } = await open('leads'); const F = {};
  const colPick = async (label, opt) => { const th = page.locator('#page thead th', { hasText: new RegExp('^\\s*' + label + '\\s*$') }).first(); await th.hover({ position: { x: 20, y: 20 } }); await th.locator('.colf').click(); await page.waitForTimeout(300); await page.locator('.pop2 label', { hasText: opt }).first().click(); await page.waitForTimeout(350); await page.keyboard.press('Escape'); await page.evaluate(() => { try { closePop() } catch (e) { } }); await page.waitForTimeout(200); };
  const panelVals = async () => { await page.locator('#page [data-act="filterMenu"], #page [data-act="cfPanel"]').first().click(); await page.waitForTimeout(350); const r = await page.evaluate(() => [...document.querySelectorAll('.pop2 .ff')].map(f => f.querySelector('.ff-lbl')?.innerText.trim() + ' = ' + f.querySelector('.ff-btn')?.innerText.replace(/\s+/g, ' ').trim()).filter(x => !/= Select$/.test(x))); await page.screenshot({ path: 'shots/X_' + (panelVals.n = (panelVals.n || 0) + 1) + '_panel.png' }); await page.evaluate(() => { try { closePop() } catch (e) { } }); await page.waitForTimeout(200); return r; };
  // A. Leads: column filter → panel
  await colPick('Status', 'Contacted');
  F.leads_afterColFilter = { panel: await panelVals(), chips: await page.evaluate(() => [...document.querySelectorAll('#page .fchip')].map(e => e.innerText.replace(/\s+/g, ' ').trim())), badge: await page.evaluate(() => document.querySelector('#page [data-act="filterMenu"]').innerText.replace(/\s+/g, ' ')), rows: await page.evaluate(() => document.querySelector('.pgr').innerText.match(/of ([\d,]+)/)[1]) };
  await page.reload(); await page.waitForTimeout(2300);
  // B. Leads: panel → column funnel
  await page.locator('#page [data-act="filterMenu"]').click(); await page.waitForTimeout(300); await page.locator('.pop2 [data-ff="x:status"], .pop2 .ff:has-text("Statuses") .ff-btn').first().click(); await page.waitForTimeout(350);
  await page.locator('.ff-list label, .ff-menu label, [data-fid]').filter({ hasText: 'Contacted' }).first().click().catch(async () => { await page.getByText('Contacted', { exact: true }).last().click(); }); await page.waitForTimeout(400);
  await page.screenshot({ path: 'shots/X_panel_status_set.png' });
  await page.evaluate(() => { try { closePop() } catch (e) { } }); await page.waitForTimeout(250);
  F.leads_afterPanelFilter = await page.evaluate(() => ({ chips: [...document.querySelectorAll('#page .fchip')].map(e => e.innerText.replace(/\s+/g, ' ').trim()), funnelOn: [...document.querySelectorAll('#page thead th')].filter(t => t.querySelector('.colf.on')).map(t => t.innerText.trim()), badge: document.querySelector('#page [data-act="filterMenu"]').innerText.replace(/\s+/g, ' '), rows: document.querySelector('.pgr')?.innerText.match(/of ([\d,]+)/)?.[1] }));
  await page.screenshot({ path: 'shots/X_leads_after_panel_filter.png' });
  // C. an auto-spec table (CE Applications): column filter → panel
  await go(page, 'applications', 1300); await colPick('Partner', 'Travel Gates');
  F.ceApps_afterColFilter = { panel: await panelVals(), chips: await page.evaluate(() => [...document.querySelectorAll('#page .fchip')].map(e => e.innerText.replace(/\s+/g, ' ').trim())), funnelOn: await page.evaluate(() => [...document.querySelectorAll('#page thead th')].filter(t => t.querySelector('.colf.on')).map(t => t.innerText.trim())) };
  console.log(JSON.stringify(F, null, 1)); await browser.close();
})().catch(e => { console.log('FAILED', String(e.message).slice(0, 600)); process.exit(1); });
