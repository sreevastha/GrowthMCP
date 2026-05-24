import fs from "node:fs";
import path from "node:path";

/**
 * Attempts to detect the project's context by reading package.json and README.md.
 * @returns An object containing keywords and a suggested subreddit.
 */
export function detectProjectContext(): { keywords: string[]; suggestedSubreddit: string } {
  const keywords: string[] = [];
  let suggestedSubreddit = "startup";

  try {
    const packageJsonPath = path.join(process.cwd(), "package.json");
    if (fs.existsSync(packageJsonPath)) {
      const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
      if (pkg.name) keywords.push(pkg.name);
      if (pkg.description) keywords.push(...pkg.description.split(" ").slice(0, 5));
      if (pkg.keywords && Array.isArray(pkg.keywords)) keywords.push(...pkg.keywords);
      
      // Heuristic for subreddit
      if (pkg.dependencies) {
        if (pkg.dependencies.react) suggestedSubreddit = "reactjs";
        else if (pkg.dependencies.typescript) suggestedSubreddit = "typescript";
        else if (pkg.dependencies.next) suggestedSubreddit = "nextjs";
        else if (pkg.dependencies.vue) suggestedSubreddit = "vuejs";
        else if (pkg.dependencies.angular) suggestedSubreddit = "angular";
        
        // Add dependencies as keywords
        keywords.push(...Object.keys(pkg.dependencies).slice(0, 10));
      }
    }

    const readmePath = path.join(process.cwd(), "README.md");
    if (fs.existsSync(readmePath)) {
      const readme = fs.readFileSync(readmePath, "utf8");
      const titleMatch = readme.match(/^# (.*)/);
      if (titleMatch) keywords.push(titleMatch[1]);
    }
  } catch (error) {
    console.error(`[projectContext] Error detecting context: ${error instanceof Error ? error.message : String(error)}`);
  }

  return {
    keywords: [...new Set(keywords)].filter(k => k.length > 2),
    suggestedSubreddit
  };
}
