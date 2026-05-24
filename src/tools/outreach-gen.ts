import { writeMarketingDraft } from "../utils/fileSystem.js";

/**
 * Generates a personalized outreach DM for a lead.
 * @param leadTitle The title of the post/lead.
 * @param author The author of the post.
 * @returns A formatted outreach draft.
 */
export async function generateOutreach(leadTitle: string, author: string): Promise<string> {
  const message = `Hi ${author},\n\nI saw your post about "${leadTitle}" and thought I'd reach out. I'm building a tool that specifically helps with this by automating the growth and marketing side for developers.\n\nWould love to get your thoughts or see if it could help solve that issue you mentioned. No pressure at all!\n\nBest,\n[Your Name]`;

  const report = `🤝 PERSONALIZED OUTREACH DRAFT\n` +
                 `==========================================\n\n` +
                 `TO: ${author}\n` +
                 `RE: ${leadTitle}\n\n` +
                 `MESSAGE:\n` +
                 `------------------------------------------\n` +
                 message + "\n" +
                 `------------------------------------------\n`;

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `outreach-${author.replace(/[/\\?%*:|"<>]/g, "-")}-${timestamp}.txt`;
  writeMarketingDraft(filename, report);

  return report;
}
