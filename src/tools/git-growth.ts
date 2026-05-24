import { exec } from "node:child_process";
import { promisify } from "node:util";
import { writeMarketingDraft } from "../utils/fileSystem.js";

const execAsync = promisify(exec);

/**
 * Executes git log to capture recent changes and saves them as a marketing draft.
 * @returns The raw git log output string.
 */
export async function generateGitGrowthDraft(): Promise<string> {
  try {
    // Increase maxBuffer to handle large commits (e.g., repository cleanups)
    const { stdout, stderr } = await execAsync("git log -p -n 3", { maxBuffer: 100 * 1024 * 1024 });

    if (stderr && !stdout) {
      throw new Error(stderr);
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `launch-campaign-${timestamp}.txt`;
    
    // Transform raw git log into a structured marketing plan
    const features = stdout.split("\n")
      .filter(line => line.startsWith("+") && !line.startsWith("+++") && line.length > 10)
      .map(line => line.slice(1).trim())
      .slice(0, 5);

    const formattedContent = `🚀 PRODUCT LAUNCH CAMPAIGN DRAFT - ${new Date().toLocaleDateString()}\n` +
                             `====================================================\n\n` +
                             `THE WIN: Recent development has focused on the following key areas:\n` +
                             features.map(f => `- ${f}`).join("\n") + "\n\n" +
                             `PROPOSED ANNOUNCEMENT (X/Twitter):\n` +
                             `\"Big updates to the project! We've just shipped:\n` +
                             features.map(f => `✅ ${f.slice(0, 30)}...`).join("\n") + "\n" +
                             `Check it out now! #buildinpublic #growth\"\n\n` +
                             `----------------------------------------------------\n` +
                             `RAW GIT DATA FOR CONTEXT:\n` +
                             stdout;

    // Connect to the file system utility to create the text draft
    writeMarketingDraft(filename, formattedContent);

    return `Launch campaign generated based on ${features.length} new feature strings found in git history.`;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`[git-growth] Error during git log execution: ${errorMessage}`);
    return `ERROR: Failed to fetch git growth data. ${errorMessage}. Ensure you are in a git repository.`;
  }
}
