import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { generateGitGrowthDraft } from "./tools/git-growth.js";
import { huntSocialTrends } from "./tools/social-hunter.js";
import { scrapeCompetitorGap } from "./tools/competitor-gap.js";
import { detectProjectContext } from "./utils/projectContext.js";
import { auditSEOKeywords } from "./tools/seo-audit.js";
import { scoreLeads } from "./tools/lead-scorer.js";
import { generateOutreach } from "./tools/outreach-gen.js";
import { summarizeSocialPost } from "./tools/social-summarizer.js";

const server = new McpServer({
  name: "GrowthMCP",
  version: "1.0.0",
});

// Tool: Get Project Context
server.tool(
  "get_project_context",
  "Analyzes the current project folder (package.json, README) to extract keywords and suggest relevant subreddits.",
  {},
  async () => {
    const context = detectProjectContext();
    return {
      content: [
        {
          type: "text",
          text: `Project context detected:\nKeywords: ${context.keywords.join(", ")}\nSuggested Subreddit: r/${context.suggestedSubreddit}`,
        },
      ],
    };
  }
);

// Tool: Generate Launch Campaign
server.tool(
  "generate_launch_campaign",
  "Analyzes recent git history to generate a launch campaign draft.",
  {},
  async () => {
    const gitLog = await generateGitGrowthDraft();
    return {
      content: [
        {
          type: "text",
          text: `Git history analyzed and draft created in ./marketing-drafts/.\n\nSummary:\n${gitLog}`,
        },
      ],
    };
  }
);

// Tool: Social Trend Hunter
server.tool(
  "hunt_social_trends",
  "Fetches latest posts from a subreddit to identify growth trends.",
  {
    subreddit: z.string().describe("The name of the subreddit to analyze (e.g., 'typescript')"),
  },
  async ({ subreddit }) => {
    const trends = await huntSocialTrends(subreddit);
    return {
      content: [
        {
          type: "text",
          text: `Social trends for r/${subreddit} collected and saved to ./marketing-drafts/.\n\nPreview:\n${trends.slice(0, 500)}${trends.length > 500 ? "..." : ""}`,
        },
      ],
    };
  }
);

// Tool: Competitor Gap Analysis
server.tool(
  "analyze_competitor_gap",
  "Scrapes a competitor URL to identify content and positioning gaps.",
  {
    url: z.string().url().describe("The competitor URL to scrape"),
  },
  async ({ url }) => {
    const analysis = await scrapeCompetitorGap(url);
    return {
      content: [
        {
          type: "text",
          text: `Competitor gap analysis for ${url} completed and saved to ./marketing-drafts/.\n\nPreview:\n${analysis.slice(0, 500)}${analysis.length > 500 ? "..." : ""}`,
        },
      ],
    };
  }
);

// NEW TOOL: SEO Audit
server.tool(
  "audit_seo",
  "Analyzes local project files for SEO keywords and meta-potential.",
  {},
  async () => {
    const report = await auditSEOKeywords();
    return {
      content: [{ type: "text", text: report }],
    };
  }
);

// NEW TOOL: Lead Outreach Generator
server.tool(
  "generate_outreach",
  "Generates a personalized outreach draft for a specific lead.",
  {
    leadTitle: z.string().describe("The title of the lead/post"),
    author: z.string().describe("The author of the post"),
  },
  async ({ leadTitle, author }) => {
    const draft = await generateOutreach(leadTitle, author);
    return {
      content: [{ type: "text", text: draft }],
    };
  }
);

// NEW TOOL: Social Summarizer
server.tool(
  "summarize_post",
  "Creates a verified, trusted summary of a social post with citations.",
  {
    title: z.string().describe("The post title"),
    author: z.string().describe("The author"),
    link: z.string().url().describe("The direct link to the post"),
    content: z.string().optional().describe("Optional body content of the post"),
  },
  async (post) => {
    const summary = await summarizeSocialPost(post);
    return {
      content: [{ type: "text", text: summary }],
    };
  }
);

// NEW TOOL: Lead Scorer
server.tool(
  "score_leads",
  "Scores a list of social posts by buying intent and identifies high-value leads.",
  {
    posts: z.array(z.any()).describe("The list of posts to score (from hunt_social_trends)"),
  },
  async ({ posts }) => {
    const report = await scoreLeads(posts);
    return {
      content: [{ type: "text", text: report }],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("GrowthMCP server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
