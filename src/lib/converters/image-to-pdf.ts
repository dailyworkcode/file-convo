import { PDFDocument } from 'pdf-lib';
import sharp from 'sharp';

export async function imageToPdf(imageBuffers: Buffer[]): Promise<Buffer> {
    const pdfDoc = await PDFDocument.create();

    for (const buffer of imageBuffers) {
        // Process image with sharp to ensure compatible format and get dimensions
        const image = sharp(buffer);
        const metadata = await image.metadata();

        // Convert to JPEG for embedding if not already
        const jpegBuffer = await image.jpeg().toBuffer();

        const { width, height } = metadata;
        if (!width || !height) continue;

        const page = pdfDoc.addPage([width, height]);
        const pdfImage = await pdfDoc.embedJpg(jpegBuffer);

        page.drawImage(pdfImage, {
            x: 0,
            y: 0,
            width,
            height,
        });
    }

    const pdfBytes = await pdfDoc.save();
    return Buffer.from(pdfBytes);
}
