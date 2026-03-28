const libre = require("libreoffice-convert");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");

const convert = promisify(libre.convert);

async function testPptToPdf() {
    console.log("Testing PPT to PDF conversion...");
    try {
        // We'll need a sample pptx file. Let's see if one exists or create a dummy one if possible.
        // Actually, let's just use one from the project if available.
        const pptPath = "valid-test.pptx";
        if (!fs.existsSync(pptPath)) {
            console.error(`Sample file ${pptPath} not found.`);
            return;
        }

        const pptBuffer = fs.readFileSync(pptPath);
        console.log(`Read ${pptPath}, size: ${pptBuffer.length} bytes`);

        const pdfBuffer = await convert(pptBuffer, ".pdf", undefined);
        fs.writeFileSync("output_test.pdf", pdfBuffer);
        console.log("SUCCESS: PPT to PDF conversion worked. Result saved to output_test.pdf");
    } catch (e) {
        console.error("PPT to PDF conversion failed:", e.message);
    }
}

testPptToPdf();
