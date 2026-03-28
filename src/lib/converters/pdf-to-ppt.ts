import * as libre from "libreoffice-convert";
import { promisify } from "util";

const convert = promisify(libre.convertWithOptions);

export async function pdfToPpt(pdfBuffer: Buffer): Promise<Buffer> {
    try {
        // Attempt LibreOffice conversion with Impress filter for PDF
        const options = {
            sofficeAdditionalArgs: ["--infilter=impress_pdf_import"]
        };

        const pptxBuffer = await convert(pdfBuffer, ".pptx", undefined, options);
        return pptxBuffer as Buffer;
    } catch (error: any) {
        console.error("PDF to PPT conversion failed:", error.message);
        throw new Error("PDF to PPT conversion failed. Ensure LibreOffice is installed on the server.");
    }
}
