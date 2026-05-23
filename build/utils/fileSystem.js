import fs from "node:fs";
import path from "node:path";
const DRAFTS_DIR = "./marketing-drafts";
/**
 * Safely writes a string to a file within the marketing-drafts directory.
 * @param filename The name of the file to create.
 * @param content The string content to write.
 */
export function writeMarketingDraft(filename, content) {
    try {
        // Ensure the directory exists
        if (!fs.existsSync(DRAFTS_DIR)) {
            fs.mkdirSync(DRAFTS_DIR, { recursive: true });
        }
        const filePath = path.join(DRAFTS_DIR, filename);
        fs.writeFileSync(filePath, content, "utf8");
        console.error(`[fileSystem] Successfully wrote draft to: ${filePath}`);
    }
    catch (error) {
        console.error(`[fileSystem] Error writing draft: ${error instanceof Error ? error.message : String(error)}`);
        throw error;
    }
}
