import { exec } from "node:child_process";
import { promisify } from "node:util";
import { writeMarketingDraft } from "../utils/fileSystem.js";
const execAsync = promisify(exec);
/**
 * Executes git log to capture recent changes and saves them as a marketing draft.
 * @returns The raw git log output string.
 */
export async function generateGitGrowthDraft() {
    try {
        // Task 2.1: Execute git log -p -n 3 to get raw commit data
        const { stdout, stderr } = await execAsync("git log -p -n 3");
        if (stderr && !stdout) {
            throw new Error(stderr);
        }
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const filename = `git-growth-${timestamp}.txt`;
        const formattedContent = `GIT GROWTH ANALYSIS - ${new Date().toLocaleString()}\n` +
            `==========================================\n\n` +
            stdout;
        // Connect to the file system utility to create the text draft
        writeMarketingDraft(filename, formattedContent);
        return stdout;
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(`[git-growth] Error during git log execution: ${errorMessage}`);
        return `ERROR: Failed to fetch git growth data. ${errorMessage}. Ensure you are in a git repository.`;
    }
}
