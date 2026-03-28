import * as libre from "libreoffice-convert";
import { promisify } from "util";

const convert = promisify(libre.convert);

export async function excelToPdf(excelBuffer: Buffer): Promise<Buffer> {
    try {
        // Excel to PDF conversion using LibreOffice
        const pdfBuffer = await convert(excelBuffer, ".pdf", undefined);
        return pdfBuffer as Buffer;
    } catch (error: any) {
        console.error("Excel to PDF conversion failed:", error.message);
        throw new Error("Excel to PDF conversion failed. Ensure LibreOffice is installed on the server.");
    }
}
