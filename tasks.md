# GrowthMCP Implementation Tasks

## Phase 1: Foundation
* [x] Task 1.1: Initialize package.json with ESM configuration and install dependencies (@modelcontextprotocol/sdk, zod, cheerio, rss-parser, typescript, @types/node, ts-node).
* [x] Task 1.2: Generate tsconfig.json optimized for Node.js target, targeting output compilation inside the /build folder using ES modules.
* [x] Task 1.3: Set up src/index.ts declaring an empty McpServer listening on StdioServerTransport.
* [x] Task 1.4: Implement a file writing utility inside src/utils/fileSystem.ts using Node's fs to write strings safely inside ./marketing-drafts/.

## Phase 2: Core Tool Implementation
* [x] Task 2.1: Write src/tools/git-growth.ts executing `git log -p -n 3` via child_process.exec to yield raw commit data. Connect it to fs.writeFileSync to create text drafts.
* [x] Task 2.2: Register the generate_launch_campaign tool inside src/index.ts using server.tool() and an empty input schema via Zod.
* [x] Task 2.3: Create src/tools/social-hunter.ts using rss-parser to fetch free public JSON feeds from `https://www.reddit.com/r/{subreddit}/new/.rss`.
* [x] Task 2.4: Implement web scraping utility in src/tools/competitor-gap.ts utilizing cheerio to pull headings and paragraphs from competitor URLs.