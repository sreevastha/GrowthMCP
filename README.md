# GrowthMCP

Autonomous Growth Intelligence Infrastructure for Startups and AI Agents

GrowthMCP is a Model Context Protocol (MCP) server designed to help startups automate growth research, market intelligence, SEO analysis, competitor tracking, and outreach workflows using AI agents.

It enables Claude Code, Cursor, Gemini CLI, Windsurf, and other MCP-compatible environments to execute growth-focused workflows through a secure and structured interface.

GrowthMCP acts as an AI-native Chief Growth Officer for modern startups.

---

## Architecture

![GrowthMCP Architecture](arch.png)

---

## Overview

Startups often struggle with:

* identifying market demand
* finding high-intent users
* understanding competitors
* preparing launch campaigns
* improving visibility
* managing growth workflows

GrowthMCP provides a unified growth intelligence layer that allows AI agents to automate these operations without modifying application source code.

The platform focuses on:

* startup growth operations
* market research
* social intelligence
* launch preparation
* SEO analysis
* lead discovery
* competitor tracking

---

## Why GrowthMCP?

AI agents can already write code.

Modern startups also need:

* market intelligence
* audience research
* competitive analysis
* growth execution
* acquisition workflows
* launch preparation

GrowthMCP gives AI agents access to structured startup growth operations through the Model Context Protocol (MCP).

---

## Core Capabilities

### Strategic Analysis

Analyze startup and product context to generate growth-focused insights.

Features:

* Startup positioning analysis
* Launch campaign generation
* Git history intelligence
* Product messaging analysis
* Audience and persona detection

Example Use Cases:

* Generate launch messaging from repository activity
* Create startup positioning summaries
* Identify target audience categories
* Analyze product communication gaps

---

### Social Intelligence

Discover real user pain points and growth opportunities across online communities.

Features:

* Startup trend discovery
* Reddit discussion monitoring
* High-intent lead scoring
* Verified thread summarization
* Community pain point analysis

Example Use Cases:

* Find users actively searching for solutions
* Discover startup-related market gaps
* Monitor developer and SaaS discussions
* Analyze customer frustration patterns

---

### Growth Execution

Automate foundational startup growth workflows.

Features:

* SEO auditing
* Long-tail keyword analysis
* Competitor gap analysis
* Personalized outreach generation
* Growth optimization insights

Example Use Cases:

* Improve search visibility
* Analyze competitor positioning
* Generate outreach drafts
* Discover SEO opportunities

---

## Example Workflow

```text
1. Scan startup and developer discussions
2. Detect pain points and opportunities
3. Score high-intent leads
4. Analyze competitor positioning
5. Generate launch messaging
6. Create outreach drafts
7. Suggest SEO improvements
```

---

## Available Tools

| Tool                       | Category | Description                                |
| -------------------------- | -------- | ------------------------------------------ |
| `audit_seo`                | SEO      | Analyze keyword density and metadata gaps  |
| `hunt_social_trends`       | Social   | Scan Reddit discussions and startup trends |
| `score_leads`              | Social   | Rank leads using intent-based scoring      |
| `summarize_post`           | Social   | Generate verified summaries with citations |
| `analyze_competitor_gap`   | Strategy | Identify competitor positioning weaknesses |
| `generate_outreach`        | Growth   | Generate personalized outreach drafts      |
| `generate_launch_campaign` | Strategy | Convert Git history into launch messaging  |

---

## Installation

### Prerequisites

* Node.js v18+
* npm

---

### Clone Repository

```bash
git clone https://github.com/sreevastha/GrowthMCP.git
cd GrowthMCP
```

---

### Install Dependencies

```bash
npm install
```

---

### Build Project

```bash
npm run build
```

---

## MCP Integration

### Claude Code

Add the server to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "growth-mcp": {
      "command": "node",
      "args": ["ABSOLUTE_PATH/build/index.js"]
    }
  }
}
```

---

### Gemini CLI

```bash
gemini mcp add growth-mcp node ABSOLUTE_PATH/build/index.js
```

---

### Cursor / Windsurf

Configure a new MCP stdio server:

| Field     | Value                        |
| --------- | ---------------------------- |
| Name      | GrowthMCP                    |
| Command   | node                         |
| Arguments | ABSOLUTE_PATH/build/index.js |

---

## Security Model

GrowthMCP follows a strict read-only architecture.

The included `rules.md` safety layer prevents AI agents from:

* modifying repositories
* deleting files
* rewriting application code
* performing destructive operations

The server is designed only for:

* analysis
* intelligence gathering
* research workflows
* growth automation

This architecture makes GrowthMCP safer for startup and production environments.

---

## Technical Specifications

| Category     | Technology                   |
| ------------ | ---------------------------- |
| Runtime      | Node.js                      |
| Language     | TypeScript                   |
| Protocol     | Model Context Protocol (MCP) |
| Architecture | Stateless                    |
| Validation   | Zod                          |
| Parsing      | Cheerio                      |
| Feeds        | RSS Parser                   |

---

## Startup Use Cases

### Early-Stage Startups

* Validate product positioning
* Monitor customer pain points
* Generate launch campaigns

### SaaS Products

* Analyze competitors
* Discover SEO opportunities
* Identify acquisition channels

### Indie Founders

* Automate growth research
* Find target communities
* Generate outreach drafts

### AI Agent Workflows

* Execute autonomous growth operations
* Perform market intelligence analysis
* Generate structured startup insights

---

## Project Structure

```text
src/
├── tools/
├── services/
├── utils/
├── types/
└── index.ts
```

---

## Contributing

Contributions are welcome.

Areas of interest:

* social intelligence improvements
* lead scoring enhancements
* SEO analysis improvements
* startup intelligence workflows
* MCP integrations

### Contribution Steps

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/feature-name`
3. Commit your changes: `git commit -m "Add feature"`
4. Push to your fork: `git push origin feature/feature-name`
5. Open a Pull Request.

---

## License

MIT License

---

## Author

Sreevastha Thotamsetty

GitHub:
https://github.com/sreevastha

LinkedIn:
https://linkedin.com/in/sreevasthathotamsetty
