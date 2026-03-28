const { pdfToDocx } = require("./src/lib/converters/pdf-to-docx");
const { PDFDocument, StandardFonts } = require("pdf-lib");
const fs = require("fs");

async function testConversion() {
    console.log("--- Starting PDF to DOCX Conversion Test ---");

    try {
        // 1. Create a dummy PDF
        console.log("Creating dummy PDF...");
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage();
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        page.drawText("Hello World, this is a test PDF for conversion!", {
            x: 50,
            y: 700,
            size: 20,
            font,
        });
        const pdfBytes = await pdfDoc.save();
        const pdfBuffer = Buffer.from(pdfBytes);

        // 2. Run the converter
        console.log("Running converter...");
        const docxBuffer = await pdfToDocx(pdfBuffer);

        // 3. Save the result
        console.log("Saving DOCX result to test-output.docx...");
        fs.writeFileSync("test-output.docx", docxBuffer);

        console.log("SUCCESS: Conversion completed and saved to test-output.docx");
    } catch (error) {
        console.error("FAILURE: Conversion test failed!");
        console.error(error);
    }
}

testConversion();
