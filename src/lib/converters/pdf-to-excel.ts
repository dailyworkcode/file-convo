import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import os from "os";

const execPromise = promisify(exec);

export async function pdfToExcel(pdfBuffer: Buffer): Promise<Buffer> {
    const tempDir = os.tmpdir();
    const sessionId = Date.now();
    const tempPdfPath = path.join(tempDir, `input-${sessionId}.pdf`);
    const tempCsvPath = path.join(tempDir, `input-${sessionId}.csv`);
    const tempXlsxPath = path.join(tempDir, `input-${sessionId}.xlsx`);

    try {
        // Step 1: Save PDF to temp file
        fs.writeFileSync(tempPdfPath, pdfBuffer);

        // Step 2: Extract text using pdftotext (preserves layout)
        // Using .csv extension helps LibreOffice recognize it as a spreadsheet
        await execPromise(`pdftotext -layout "${tempPdfPath}" "${tempCsvPath}"`);

        if (!fs.existsSync(tempCsvPath)) {
            throw new Error("Failed to extract text from PDF");
        }

        // Step 3: Convert CSV to XLSX using LibreOffice directly
        // We use exec instead of libreoffice-convert because the library 
        // often loses the file extension on input, causing filter detection to fail.
        await execPromise(`soffice --headless --convert-to xlsx "${tempCsvPath}" --outdir "${tempDir}"`);

        if (!fs.existsSync(tempXlsxPath)) {
            throw new Error("Failed to generate XLSX file");
        }

        const excelBuffer = fs.readFileSync(tempXlsxPath);
        return excelBuffer;
    } catch (error: any) {
        console.error("PDF to Excel conversion failed:", error.message);
        throw new Error(`PDF to Excel conversion failed: ${error.message}`);
    } finally {
        // Cleanup all temp files
        const filesToCleanup = [tempPdfPath, tempCsvPath, tempXlsxPath];
        filesToCleanup.forEach(file => {
            if (fs.existsSync(file)) {
                try { fs.unlinkSync(file); } catch (e) { /* ignore cleanup errors */ }
            }
        });
    }
}
