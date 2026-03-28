import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import os from "os";

const execPromise = promisify(exec);

/**
 * Converts a PDF buffer to an array of Image buffers (JPEG).
 * Uses pdftocairo (part of poppler-utils) which is efficient and produces high-quality images.
 */
export async function pdfToImage(pdfBuffer: Buffer): Promise<Buffer[]> {
    const tempDir = path.join(os.tmpdir(), `pdf-to-img-${Date.now()}`);
    const inputPath = path.join(tempDir, 'input.pdf');

    try {
        // 1. Setup temporary workspace
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }
        fs.writeFileSync(inputPath, pdfBuffer);

        // 2. Run pdftocairo
        // -jpeg: output JPEG format
        // -r 150: 150 DPI (good balance between quality and size)
        // inputPath: input file
        // path.join(tempDir, 'page'): output prefix, results in page-1.jpg, page-2.jpg, etc.
        const outputPrefix = path.join(tempDir, 'page');
        await execPromise(`pdftocairo -jpeg -r 150 "${inputPath}" "${outputPrefix}"`);

        // 3. Collect generated images
        const files = fs.readdirSync(tempDir);
        const imageFiles = files
            .filter(f => f.startsWith('page-') && f.endsWith('.jpg'))
            .sort((a, b) => {
                // Natural sort: page-1.jpg, page-2.jpg, ..., page-10.jpg
                const numA = parseInt(a.match(/\d+/)![0]);
                const numB = parseInt(b.match(/\d+/)![0]);
                return numA - numB;
            });

        const buffers = imageFiles.map(file => fs.readFileSync(path.join(tempDir, file)));

        if (buffers.length === 0) {
            throw new Error("PDF to Image conversion failed: No images were generated.");
        }

        return buffers;
    } catch (error: any) {
        console.error("PDF to Image conversion error:", error);
        throw new Error(`PDF to Image conversion failed: ${error.message}`);
    } finally {
        // 4. Cleanup
        try {
            if (fs.existsSync(tempDir)) {
                // Delete files individually first (safer on some systems)
                const files = fs.readdirSync(tempDir);
                for (const file of files) {
                    fs.unlinkSync(path.join(tempDir, file));
                }
                fs.rmdirSync(tempDir);
            }
        } catch (cleanupError) {
            console.warn("Failed to cleanup temporary directory:", cleanupError);
        }
    }
}
