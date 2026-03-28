import * as libre from "libreoffice-convert";
import { promisify } from "util";

const convert = promisify(libre.convert);

export async function pptToPdf(pptBuffer: Buffer): Promise<Buffer> {
    try {
        // PPT to PDF conversion using LibreOffice
        const pdfBuffer = await convert(pptBuffer, ".pdf", undefined);
        return pdfBuffer as Buffer;
    } catch (error: any) {
        console.error("PPT to PDF conversion failed:", error.message);
        throw new Error("PPT to PDF conversion failed. Ensure LibreOffice is installed on the server.");
    }
}
