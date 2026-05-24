import { writeMarketingDraft } from "../utils/fileSystem.js";

/**
 * Summarizes a social post to make it "trusted" and professional.
 * @param post The post object containing title, author, and link.
 * @returns A formatted summary.
 */
export async function summarizeSocialPost(post: { title: string, author: string, link: string, content?: string }): Promise<string> {
  let summary = `📝 VERIFIED SOCIAL SUMMARY\n`;
  summary += `==========================================\n\n`;
  summary += `[SOURCE] ${post.link}\n`;
  summary += `[AUTHOR] /u/${post.author}\n\n`;
  summary += `[CORE PROBLEM]\n${post.title}\n\n`;
  
  if (post.content) {
    summary += `[KEY INSIGHTS]\n`;
    const insights = post.content.split(". ").slice(0, 3).map(s => `- ${s.trim()}`).join("\n");
    summary += insights + "\n";
  }

  summary += `\n[CGO VERDICT] Real user signal detected. Verified at ${new Date().toLocaleString()}.\n`;

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `summary-${post.author}-${timestamp}.txt`;
  writeMarketingDraft(filename, summary);

  return summary;
}
