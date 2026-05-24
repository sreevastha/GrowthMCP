import fs from "node:fs";
import path from "node:path";
import { writeMarketingDraft } from "../utils/fileSystem.js";

/**
 * Scans README.md and other local files for SEO potential.
 * @returns A formatted SEO audit report.
 */
export async function auditSEOKeywords(): Promise<string> {
  try {
    let report = `🔍 SEO & KEYWORD AUDIT REPORT\n`;
    report += `==========================================\n\n`;

    const readmePath = path.join(process.cwd(), "README.md");
    if (fs.existsSync(readmePath)) {
      const content = fs.readFileSync(readmePath, "utf8");
      const titleMatch = content.match(/^# (.*)/);
      const title = titleMatch ? titleMatch[1] : "Unknown";
      
      report += `[TITLE SCAN] Main Keyword: ${title}\n`;
      
      const keywords = content.toLowerCase()
        .replace(/[#*`[\]()]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 5)
        .reduce((acc: {[key: string]: number}, word) => {
          acc[word] = (acc[word] || 0) + 1;
          return acc;
        }, {});

      const sortedKeywords = Object.entries(keywords)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

      report += `\n[KEYWORD DENSITY] Top recurring terms:\n`;
      sortedKeywords.forEach(([word, count]) => {
        report += `- ${word} (${count} occurrences)\n`;
      });
    }

    report += `\n[OPPORTUNITY] Recommended Long-tail Keywords:\n`;
    report += `- "how to build ${path.basename(process.cwd())}"\n`;
    report += `- "${path.basename(process.cwd())} alternative"\n`;
    report += `- "best tools for ${path.basename(process.cwd())}"\n`;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `seo-audit-${timestamp}.txt`;
    writeMarketingDraft(filename, report);

    return report;
  } catch (error) {
    return `ERROR: SEO Audit failed. ${error instanceof Error ? error.message : String(error)}`;
  }
}
