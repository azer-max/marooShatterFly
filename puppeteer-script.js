const chromium = require('chrome-aws-lambda');
const puppeteer = require('puppeteer-core');

(async () => {
  try {
    const browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath: await chromium.executablePath,
      headless: true,
    });

    const page = await browser.newPage();
    await page.goto('https://example.com');  // Replace with your desired URL
    console.log("Page loaded successfully");

    // Additional Puppeteer actions here (e.g., screenshots, PDFs, etc.)
    await browser.close();
  } catch (error) {
    console.error("Error launching Puppeteer: ", error);
  }
})();
