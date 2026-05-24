import fs from "node:fs";
import path from "node:path";

const DRAFTS_DIR = "./marketing-drafts";

/**
 * Safely writes a string to a file within the marketing-drafts directory.
 * @param filename The name of the file to create.
 * @param content The string content to write.
 */
export function writeMarketingDraft(filename: string, content: string): void {
  try {
    const draftsDir = path.join(process.cwd(), "marketing-drafts");
    
    // Ensure the directory exists relative to the project root
    if (!fs.existsSync(draftsDir)) {
      console.error(`[fileSystem] Creating missing directory: ${draftsDir}`);
      fs.mkdirSync(draftsDir, { recursive: true });
    }

    const filePath = path.join(draftsDir, filename);
    fs.writeFileSync(filePath, content, "utf8");
    console.error(`[fileSystem] Successfully wrote report to: ${filePath}`);
  } catch (error) {
    console.error(`[fileSystem] CRITICAL ERROR writing to ${filename}: ${error instanceof Error ? error.message : String(error)}`);
    // Fallback to console if file system fails
    console.error(`[REPORT CONTENT FALLBACK]:\n${content}`);
  }
}
