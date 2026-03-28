import { PDFDocument } from "pdf-lib";

export async function splitPdf(pdfBuffer: Buffer, options?: { pageRange?: { start: number; end: number }; pagesToKeep?: number[] }): Promise<Buffer> {
    try {
        const pdf = await PDFDocument.load(pdfBuffer);
        const splitPdf = await PDFDocument.create();
        const totalPages = pdf.getPageCount();

        let indices: number[] = [];

        if (options?.pagesToKeep && options.pagesToKeep.length > 0) {
            // Filter valid indices
            indices = options.pagesToKeep.filter(i => i >= 0 && i < totalPages);
        } else {
            const start = options?.pageRange?.start || 0;
            const end = options?.pageRange?.end || 0;

            if (start < 0 || end >= totalPages || start > end) {
                // If invalid range, just take the first page
                indices = [0];
            } else {
                indices = Array.from({ length: end - start + 1 }, (_, i) => start + i);
            }
        }

        if (indices.length > 0) {
            const copiedPages = await splitPdf.copyPages(pdf, indices);
            copiedPages.forEach((page) => splitPdf.addPage(page));
        }

        const splitPdfBytes = await splitPdf.save();
        return Buffer.from(splitPdfBytes);
    } catch (error: any) {
        console.error("Split PDF failed:", error.message);
        throw new Error("Split PDF failed: " + error.message);
    }
}
