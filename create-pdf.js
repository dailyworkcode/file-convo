const { PDFDocument, rgb } = require('pdf-lib');
const fs = require('fs');

async function createValidPdf() {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage();
    page.drawText('This is a valid test PDF.', {
        x: 50,
        y: 700,
        size: 30,
        color: rgb(0, 0, 0),
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync('valid-test.pdf', pdfBytes);
    console.log('Valid PDF created: valid-test.pdf');
}

createValidPdf();
