import * as libre from "libreoffice-convert";
import { promisify } from "util";
import mammoth from "mammoth";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const convert = promisify(libre.convert);

export async function docxToPdf(docxBuffer: Buffer): Promise<Buffer> {
    try {
        // Attempt LibreOffice conversion first (best quality)
        const pdfBuffer = await convert(docxBuffer, ".pdf", undefined);
        return pdfBuffer as Buffer;
    } catch (error: any) {
        console.warn("LibreOffice conversion failed, falling back to basic mammoth extraction:", error.message);

        // Fallback: Using mammoth to extract text and pdf-lib to create PDF
        try {
            const { value: text } = await mammoth.extractRawText({ buffer: docxBuffer });

            const pdfDoc = await PDFDocument.create();
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

            const lines = text.split("\n");
            let page = pdfDoc.addPage();
            const { width, height } = page.getSize();
            const fontSize = 12;
            const margin = 50;
            let y = height - margin;

            for (const line of lines) {
                if (y < margin + fontSize) {
                    page = pdfDoc.addPage();
                    y = height - margin;
                }

                // Basic line wrapping
                const words = line.split(" ");
                let currentLine = "";

                for (const word of words) {
                    const testLine = currentLine + (currentLine ? " " : "") + word;
                    const textWidth = font.widthOfTextAtSize(testLine, fontSize);

                    if (textWidth > width - 2 * margin) {
                        page.drawText(currentLine, { x: margin, y, size: fontSize, font, color: rgb(0, 0, 0) });
                        y -= fontSize * 1.5;
                        currentLine = word;

                        if (y < margin + fontSize) {
                            page = pdfDoc.addPage();
                            y = height - margin;
                        }
                    } else {
                        currentLine = testLine;
                    }
                }

                if (currentLine) {
                    page.drawText(currentLine, { x: margin, y, size: fontSize, font, color: rgb(0, 0, 0) });
                    y -= fontSize * 1.5;
                }
            }

            const pdfBytes = await pdfDoc.save();
            return Buffer.from(pdfBytes);
        } catch (fallbackError: any) {
            console.error("Word to PDF fallback failed:", fallbackError);
            throw new Error("Conversion failed. Neither LibreOffice nor basic text extraction worked.");
        }
    }
}
