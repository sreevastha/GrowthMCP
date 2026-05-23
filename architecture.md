# GrowthMCP: Technical Architecture

## System Overview
GrowthMCP is a stateless, open-source Model Context Protocol (MCP) server running locally over standard input/output (stdio). It interfaces LLM engines with local git histories, file systems, and free external data sources.

## Technical Stack
* Runtime: Node.js with TypeScript (compiled to ES Modules in /build)
* Core SDK: @modelcontextprotocol/sdk (using McpServer and StdioServerTransport)
* Validation: zod for strict runtime parameter enforcement
* Scraping & Data: cheerio (HTML parsing) and rss-parser (Free Reddit public feed workaround)

## Strict Development Rules
* No Global Console Logs: Never use console.log for debugging. It corrupts the standard output channel used by the MCP transport protocol. Use console.error for all logging.
* Strict Data Types: All tools must have explicitly typed inputs mapped using Zod schemas.
* No Side-Effects on Generation: Marketing materials must never be automatically posted to external APIs; they must be written to the local system folder ./marketing-drafts/.

## Directory Structure
* package.json
* tsconfig.json
* src/index.ts
* src/utils/fileSystem.ts
* src/tools/git-growth.ts
* src/tools/social-hunter.ts
* src/tools/competitor-gap.ts