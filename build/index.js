import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { generateGitGrowthDraft } from "./tools/git-growth.js";
import { huntSocialTrends } from "./tools/social-hunter.js";
import { scrapeCompetitorGap } from "./tools/competitor-gap.js";
const server = new McpServer({
    name: "GrowthMCP",
    version: "1.0.0",
});
// Task 2.2: Register the generate_launch_campaign tool
server.tool("generate_launch_campaign", "Analyzes recent git history to generate a launch campaign draft.", {}, async () => {
    const gitLog = await generateGitGrowthDraft();
    return {
        content: [
            {
                type: "text",
                text: `Git history analyzed and draft created in ./marketing-drafts/.\n\nRaw Data Summary:\n${gitLog.slice(0, 500)}${gitLog.length > 500 ? "..." : ""}`,
            },
        ],
    };
});
// Register social_hunter tool
server.tool("hunt_social_trends", "Fetches latest posts from a subreddit to identify growth trends.", {
    subreddit: z.string().describe("The name of the subreddit to analyze (e.g., 'typescript')"),
}, async ({ subreddit }) => {
    const trends = await huntSocialTrends(subreddit);
    return {
        content: [
            {
                type: "text",
                text: `Social trends for r/${subreddit} collected and saved to ./marketing-drafts/.\n\nPreview:\n${trends.slice(0, 500)}${trends.length > 500 ? "..." : ""}`,
            },
        ],
    };
});
// Register competitor_gap tool
server.tool("analyze_competitor_gap", "Scrapes a competitor URL to identify content and positioning gaps.", {
    url: z.string().url().describe("The competitor URL to scrape"),
}, async ({ url }) => {
    const analysis = await scrapeCompetitorGap(url);
    return {
        content: [
            {
                type: "text",
                text: `Competitor gap analysis for ${url} completed and saved to ./marketing-drafts/.\n\nPreview:\n${analysis.slice(0, 500)}${analysis.length > 500 ? "..." : ""}`,
            },
        ],
    };
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("GrowthMCP server running on stdio");
}
main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
