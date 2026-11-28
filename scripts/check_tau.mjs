import { chromium } from 'playwright';

async function checkTAU() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.goto('https://testautomationu.applitools.com/certificate/?id=343b439d', { waitUntil: 'networkidle' });
  const text = await page.textContent('body');
  console.log('TAU Body Text Preview:');
  console.log(text.replace(/\s+/g, ' ').substring(0, 600));
  await browser.close();
}

checkTAU();
