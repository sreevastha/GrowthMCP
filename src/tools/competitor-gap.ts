import * as cheerio from "cheerio";
import { writeMarketingDraft } from "../utils/fileSystem.js";

/**
 * Scrapes a competitor's website to extract key headings and paragraph text.
 * @param url The URL of the competitor's page to analyze.
 * @returns A formatted string containing the scraped data.
 */
export async function scrapeCompetitorGap(url: string): Promise<string> {
  try {
    console.error(`[competitor-gap] Scraping URL: ${url}`);
    
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
        "Accept-Language": "en-US,en;q=0.9",
      }
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    
    let content = `⚖️ COMPETITOR POSITIONING & CONTENT GAP ANALYSIS: ${url}\n`;
    content += `==========================================================\n\n`;
    content += `[INSIGHT] Scanning for key value propositions and content headers...\n\n`;

    $("h1, h2, h3, h4, h5, h6, p, .titleline a").each((_, element) => {
      const tagName = (element as any).tagName.toUpperCase();
      const text = $(element).text().trim();
      
      if (text && !text.toLowerCase().includes("more") && text.length > 5) {
        const label = tagName === 'A' ? 'HEADLINE' : tagName;
        content += `[${label}] ${text}\n`;
      }
    });

    content += `\n[OPPORTUNITY] Based on these findings, identify what is MISSING:\n`;
    content += `- Are they focusing only on pricing and not performance?\n`;
    content += `- Do they have a clear 'How it Works' section?\n`;
    content += `- Is there a blog or community section mentioned?\n\n`;
    
    content += `----------------------------------------------------------\n`;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const domain = new URL(url).hostname.replace(/\./g, "-");
    const filename = `competitor-gap-${domain}-${timestamp}.txt`;
    
    writeMarketingDraft(filename, content);

    return content;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`[competitor-gap] Error during scraping: ${errorMessage}`);
    return `ERROR: Failed to scrape competitor data from ${url}. ${errorMessage}. The site may be blocking automated requests.`;
  }
}
