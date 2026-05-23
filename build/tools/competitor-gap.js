import * as cheerio from "cheerio";
import { writeMarketingDraft } from "../utils/fileSystem.js";
/**
 * Scrapes a competitor's website to extract key headings and paragraph text.
 * @param url The URL of the competitor's page to analyze.
 * @returns A formatted string containing the scraped data.
 */
export async function scrapeCompetitorGap(url) {
    try {
        console.error(`[competitor-gap] Scraping URL: ${url}`);
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
        }
        const html = await response.text();
        const $ = cheerio.load(html);
        let content = `COMPETITOR GAP ANALYSIS: ${url}\n`;
        content += `==========================================\n\n`;
        $("h1, h2, h3, p").each((_, element) => {
            const tagName = element.tagName.toUpperCase();
            const text = $(element).text().trim();
            if (text) {
                content += `[${tagName}] ${text}\n`;
            }
        });
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const domain = new URL(url).hostname.replace(/\./g, "-");
        const filename = `competitor-gap-${domain}-${timestamp}.txt`;
        writeMarketingDraft(filename, content);
        return content;
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(`[competitor-gap] Error during scraping: ${errorMessage}`);
        return `ERROR: Failed to scrape competitor data from ${url}. ${errorMessage}. The site may be blocking automated requests.`;
    }
}
