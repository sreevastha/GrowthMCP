# GrowthMCP: Universal Chief Growth Officer (CGO) Server

GrowthMCP is a stateless Model Context Protocol (MCP) server that automates strategic growth, marketing analysis, and social intelligence for software developers. It acts as an autonomous Chief Growth Officer, allowing AI agents to perform market research and growth execution without compromising source code integrity.

---

## Core Capabilities

GrowthMCP bridges the gap between technical development and market success through three specialized intelligence layers:

### 1. Strategic Analysis
Transforms internal project data into market-facing assets.
- Launch Campaign Generation: Analyzes Git history to draft benefit-driven product announcements.
- Project Context Extraction: Identifies target personas and community niches from local metadata.

### 2. Social Intelligence
Identifies and scores potential leads across social ecosystems.
- Social Trend Hunting: Scans platforms like Reddit for high-signal discussions.
- Intent-Based Lead Scoring: Ranks leads on a scale of 1-100 based on purchase intent and problem urgency.
- Verified Summarization: Creates trusted reports of social threads with direct citations and author attribution.

### 3. Growth Execution
Automates the foundational tasks required for user acquisition.
- SEO Audit: Scans local files for keyword density and identifies long-tail SEO opportunities.
- Competitor Gap Analysis: Audits competitor positioning to identify market weaknesses.
- Outreach Automation: Generates personalized, non-spammy communication drafts for identified leads.

---

## Installation and Integration

GrowthMCP is built on the universal MCP standard and is compatible with all MCP-enabled environments.

### Prerequisites
- Node.js (v18 or higher)
- npm

### 1. Global Setup
Clone the repository and build the production distribution:
```bash
git clone https://github.com/your-username/growthmcp.git
cd growthmcp
npm install
npm run build
```

### 2. Integration with Gemini CLI
Add the server to your Gemini configuration:
```bash
gemini mcp add growth-mcp node [ABSOLUTE_PATH_TO_BUILD]/index.js
```

### 3. Integration with Claude Code
For Anthropic's Claude Code, add the server to your `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "growth-mcp": {
      "command": "node",
      "args": ["[ABSOLUTE_PATH_TO_BUILD]/index.js"]
    }
  }
}
```

### 4. Integration with IDEs (Cursor / Windsurf)
Navigate to the MCP settings in your editor and add a new "stdio" server:
- Name: GrowthMCP
- Command: `node`
- Argument: `[ABSOLUTE_PATH_TO_BUILD]/index.js`

---

## Tool Reference

| Command | Category | Description |
| :--- | :--- | :--- |
| `audit_seo` | SEO | Scans local files for keyword density and meta-data gaps. |
| `hunt_social_trends` | Social | Fetches and tags discussions from specified subreddits. |
| `score_leads` | Social | Ranks social posts by intent-to-purchase scores. |
| `summarize_post` | Social | Creates verified summaries of threads with author citations. |
| `analyze_competitor_gap` | Strategy | Scrapes competitor URLs to identify positioning weaknesses. |
| `generate_outreach` | Growth | Creates personalized outreach drafts for specific leads. |
| `generate_launch_campaign`| Strategy | Converts Git history into structured launch plans. |

---

## Safety and Security: rules.md

GrowthMCP follows a strict "Read-Only" mandate for your source code. The included `rules.md` file serves as a global safety protocol for AI agents (Claude, Gemini, GPT). It explicitly forbids agents from modifying your codebase while allowing full access to growth intelligence tools.

---

## Technical Specifications
- Runtime: Node.js / TypeScript
- Protocol: Model Context Protocol (MCP) via stdio
- Architecture: Stateless (No local data persistence)
- Dependencies: @modelcontextprotocol/sdk, Cheerio, RSS-Parser, Zod

---

## Contributing

GrowthMCP is an open-source project, and we welcome contributions from the community to expand the capabilities of the universal CGO engine.

### How to Contribute:
1. **Fork** the repository to your own GitHub account.
2. **Clone** your fork locally.
3. **Create a feature branch** for your changes (`git checkout -b feature/amazing-new-tool`).
4. **Commit** your changes with clear, professional messages.
5. **Push** your branch to your fork.
6. **Open a Pull Request** against the main repository with a detailed description of your improvements.

We are particularly interested in new social connectors (Hacker News, LinkedIn), improved lead scoring algorithms, and expanded SEO auditing capabilities.

## License
This project is licensed under the MIT License.
