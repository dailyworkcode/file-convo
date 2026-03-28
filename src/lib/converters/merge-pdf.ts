import { PDFDocument } from "pdf-lib";

export async function mergePdfs(pdfBuffers: Buffer[]): Promise<Buffer> {
    try {
        const mergedPdf = await PDFDocument.create();

        for (const pdfBuffer of pdfBuffers) {
            const pdf = await PDFDocument.load(pdfBuffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const mergedPdfBytes = await mergedPdf.save();
        return Buffer.from(mergedPdfBytes);
    } catch (error: any) {
        console.error("Merge PDF failed:", error.message);
        throw new Error("Merge PDF failed: " + error.message);
    }
}
