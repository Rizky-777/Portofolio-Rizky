import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  
  // 1. Screenshot Hero section
  const heroSection = page.locator('section').first();
  await heroSection.screenshot({ path: 'scripts/screenshot_hero_doc_portfolio.png' });
  console.log('Saved screenshot_hero_doc_portfolio.png');
  
  // 2. Scroll to Section 03 Other Projects
  await page.evaluate(() => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView();
  });
  await page.waitForTimeout(1000);
  
  // Find other projects section
  const otherProjectsHeading = page.locator('text=Arsip Proyek').or(page.locator('text=Additional Work & Explorations')).first();
  await otherProjectsHeading.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  
  await page.screenshot({ path: 'scripts/screenshot_section03_option1.png', fullPage: false });
  console.log('Saved screenshot_section03_option1.png');
  
  // 3. Click the first project thumbnail or "Bukti" button to verify modal opens
  const firstPreview = page.locator('.group\\/thumb').first();
  if (await firstPreview.isVisible()) {
    await firstPreview.click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'scripts/screenshot_option1_modal_open.png' });
    console.log('Saved screenshot_option1_modal_open.png');
  }
  
  await browser.close();
}

main().catch(console.error);
