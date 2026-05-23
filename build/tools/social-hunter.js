import Parser from "rss-parser";
import { writeMarketingDraft } from "../utils/fileSystem.js";
const parser = new Parser();
/**
 * Fetches the latest posts from a subreddit using its public RSS feed.
 * @param subreddit The name of the subreddit to hunt in.
 * @returns A formatted string of the latest posts.
 */
export async function huntSocialTrends(subreddit) {
    try {
        const url = `https://www.reddit.com/r/${subreddit}/new/.rss`;
        console.error(`[social-hunter] Fetching trends from: ${url}`);
        const feed = await parser.parseURL(url);
        let content = `SOCIAL HUNT RESULTS: r/${subreddit}\n`;
        content += `==========================================\n\n`;
        feed.items.forEach((item) => {
            content += `Title: ${item.title}\n`;
            content += `Link: ${item.link}\n`;
            content += `Date: ${item.pubDate}\n`;
            content += `------------------------------------------\n`;
        });
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const filename = `social-hunt-${subreddit}-${timestamp}.txt`;
        writeMarketingDraft(filename, content);
        return content;
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(`[social-hunter] Error fetching RSS feed: ${errorMessage}`);
        return `ERROR: Failed to fetch social trends for r/${subreddit}. ${errorMessage}. Reddit may be rate-limiting or the subreddit is private.`;
    }
}
