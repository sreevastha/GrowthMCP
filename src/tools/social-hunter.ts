import { writeMarketingDraft } from "../utils/fileSystem.js";

/**
 * Fetches the latest posts from a subreddit using its public JSON endpoint.
 * @param subreddit The name of the subreddit to hunt in.
 * @returns A formatted string of the latest posts.
 */
export async function huntSocialTrends(subreddit: string): Promise<string> {
  try {
    const url = `https://www.reddit.com/r/${subreddit}/new.json?limit=25`;
    console.error(`[social-hunter] Fetching trends from: ${url}`);

    const response = await fetch(url, {
      headers: {
        "User-Agent": "pc:growth-mcp:v1.0.0 (by /u/anonymous)",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json() as any;
    const posts = data.data.children;
    
    let content = `SOCIAL HUNT RESULTS: r/${subreddit}\n`;
    content += `==========================================\n\n`;

    posts.forEach((post: any) => {
      const item = post.data;
      const isLead = /help|need|how|recommend|alternative|problem|issue/i.test(item.title || "");
      content += `${isLead ? "🔥 [POTENTIAL LEAD] " : ""}Title: ${item.title}\n`;
      content += `Link: https://www.reddit.com${item.permalink}\n`;
      content += `Author: ${item.author}\n`;
      content += `Upvotes: ${item.ups}\n`;
      content += `------------------------------------------\n`;
    });

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `social-hunt-${subreddit}-${timestamp}.txt`;
    
    writeMarketingDraft(filename, content);

    return content;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`[social-hunter] Error fetching JSON feed: ${errorMessage}`);
    return `ERROR: Failed to fetch social trends for r/${subreddit}. ${errorMessage}. Reddit may be rate-limiting or the subreddit is private.`;
  }
}
