import { writeMarketingDraft } from "../utils/fileSystem.js";

/**
 * Scores a list of social posts by buying intent.
 * @param posts The raw social posts data.
 * @returns A formatted scoring report.
 */
export async function scoreLeads(posts: any[]): Promise<string> {
  try {
    let report = `🔥 LEAD SCORING & INTENT ANALYSIS\n`;
    report += `==========================================\n\n`;

    const scored = posts.map(post => {
      let score = 0;
      const title = post.title.toLowerCase();
      
      if (/help|recommend|looking for|alternative|how to/i.test(title)) score += 50;
      if (/problem|issue|broken|hate/i.test(title)) score += 30;
      if (/price|cost|buy|worth/i.test(title)) score += 20;
      if (post.ups > 10) score += 10;
      
      return { ...post, score };
    }).sort((a, b) => b.score - a.score);

    scored.forEach(lead => {
      report += `[SCORE: ${lead.score}] ${lead.title}\n`;
      report += `Link: ${lead.link}\n`;
      report += `Analysis: ${lead.score > 50 ? "HIGH INTENT - Outreach Immediately" : "Observational - Monitor Thread"}\n`;
      report += `------------------------------------------\n`;
    });

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `lead-scoring-${timestamp}.txt`;
    writeMarketingDraft(filename, report);

    return report;
  } catch (error) {
    return `ERROR: Lead scoring failed. ${error instanceof Error ? error.message : String(error)}`;
  }
}
