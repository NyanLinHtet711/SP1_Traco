const puppeteer = require("puppeteer");

async function scrapeEbay(query) {
  try {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    await page.goto(
      `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(
        query
      )}&_sacat=0&_from=R40&LH_BIN=1&LH_ItemCondition=3&_sop=12`,
      { waitUntil: "domcontentloaded", timeout: 60000 }
    );

    const products = await page.evaluate(() => {
      return Array.from(document.querySelectorAll(".s-item")).map((item) => {
        const title =
          item.querySelector(".s-item__title")?.innerText.trim() || "No title";
        const price =
          item.querySelector(".s-item__price")?.innerText.trim() || "No price";
        const link = item.querySelector(".s-item__link")?.href || "#";

        return { title, price, link };
      });
    });

    await browser.close();
    return products.slice(2, 5);
  } catch (error) {
    console.error("Error scraping eBay:", error);
    return [];
  }
}

// async function scrapeShopee() {
//   try {
//     const browser = await puppeteer.launch({ headless: true });
//     const page = await browser.newPage();

//     await page.goto(
//       `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(
//         query
//       )}&_sacat=0&_from=R40&LH_BIN=1&LH_ItemCondition=3&_sop=12`,
//       { waitUntil: "domcontentloaded", timeout: 60000 }
//     );

//     const products = await page.evaluate(() => {
//       return Array.from(document.querySelectorAll(".s-item")).map((item) => {
//         const title =
//           item.querySelector(".s-item__title")?.innerText.trim() || "No title";
//         const price =
//           item.querySelector(".s-item__price")?.innerText.trim() || "No price";
//         const link = item.querySelector(".s-item__link")?.href || "#";

//         return { title, price, link };
//       });
//     });

//     await browser.close();
//     return products.slice(2, 5);
//   } catch (error) {
//     console.error("Error scraping eBay:", error);
//     return [];
//   }
// }

exports.getEcommerceService = async (query) => {
  try {
    const ebayData = await scrapeEbay(query);
    // const rakutenData = await scrapeLazada(query);
    return [...ebayData]; // ✅ Returns only USD prices
  } catch (error) {
    console.error("Error fetching ecommerce data:", error);
    throw new Error(error.message);
  }
};
