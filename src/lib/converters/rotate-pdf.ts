import { PDFDocument, degrees } from 'pdf-lib';

export async function rotatePdf(buffer: Buffer, rotation: number = 90): Promise<Buffer> {
    const pdfDoc = await PDFDocument.load(buffer);
    const pages = pdfDoc.getPages();

    for (const page of pages) {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees((currentRotation + rotation) % 360));
    }

    const pdfBytes = await pdfDoc.save();
    return Buffer.from(pdfBytes);
}
