import * as libre from "libreoffice-convert";
import { promisify } from "util";
import { exec } from "child_process";
import { Document, Packer, Paragraph, TextRun } from "docx";
import fs from "fs";
import path from "path";
import os from "os";

const convert = promisify(libre.convertWithOptions);
const execPromise = promisify(exec);

export async function pdfToDocx(pdfBuffer: Buffer): Promise<Buffer> {
    try {
        // Attempt LibreOffice conversion first (best quality)
        // Using infilter=writer_pdf_import to correctly handle PDF inputs
        const options = {
            sofficeAdditionalArgs: ["--infilter=writer_pdf_import"]
        };

        // Use any to avoid type issues with the library's sometimes-incomplete types
        const docxBuffer = await convert(pdfBuffer, ".docx", undefined, options);
        return docxBuffer as Buffer;
    } catch (error: any) {
        console.warn("LibreOffice conversion failed, falling back to basic extraction:", error.message);

        // Fallback: Use pdftotext to extract text and docx to create a Word file
        try {
            const tempPdfPath = path.join(os.tmpdir(), `input-${Date.now()}.pdf`);
            fs.writeFileSync(tempPdfPath, pdfBuffer);

            try {
                const { stdout } = await execPromise(`pdftotext "${tempPdfPath}" -`);

                const doc = new Document({
                    sections: [{
                        properties: {},
                        children: stdout.split('\n').map(line =>
                            new Paragraph({
                                children: [new TextRun(line)],
                            })
                        ),
                    }],
                });

                const buffer = await Packer.toBuffer(doc);
                return buffer;
            } finally {
                if (fs.existsSync(tempPdfPath)) {
                    fs.unlinkSync(tempPdfPath);
                }
            }
        } catch (fallbackError: any) {
            console.error("PDF to Word fallback failed:", fallbackError);
            throw new Error("PDF to Word conversion failed. Ensure LibreOffice and poppler-utils are installed on the server.");
        }
    }
}
