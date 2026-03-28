const fs = require('fs');
const path = require('path');

// Mocking @/lib/converters paths by using relative paths
// We need to run this with a tool that understands TS or just use the compiled JS if available
// Since I can't easily run TS here without setup, I'll check if I can use ts-node or just check the code again.

// Wait, I can try to run the conversion logic directly in a JS script by copying the core parts.
const libre = require("libreoffice-convert");
const { promisify } = require("util");
const { PDFParse } = require("pdf-parse");
const { Document, Packer, Paragraph, TextRun } = require("docx");

const convert = promisify(libre.convert);

async function testPdfToDocx() {
    console.log("Starting test...");
    const pdfBuffer = fs.readFileSync('test.pdf');

    try {
        console.log("Attempting LibreOffice conversion...");
        const docxBuffer = await convert(pdfBuffer, ".docx", undefined);
        console.log("LibreOffice conversion successful!");
        fs.writeFileSync('output-libre.docx', docxBuffer);
    } catch (error) {
        console.warn("LibreOffice failed (expected if not in right env):", error.message);

        try {
            console.log("Attempting fallback conversion...");
            const parser = new PDFParse({ data: pdfBuffer });
            const data = await parser.getText();
            console.log("PDF parsed, text length:", data.text.length);

            const doc = new Document({
                sections: [{
                    children: data.text.split("\n").map(line =>
                        new Paragraph({ children: [new TextRun(line)] })
                    ),
                }],
            });

            const buffer = await Packer.toBuffer(doc);
            console.log("Fallback conversion successful!");
            fs.writeFileSync('output-fallback.docx', buffer);
        } catch (fallbackError) {
            console.error("Fallback failed:", fallbackError);
        }
    }
}

testPdfToDocx();
