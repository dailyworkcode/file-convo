const libre = require("libreoffice-convert");
const { promisify } = require("util");
const fs = require("fs");

const convert = promisify(libre.convertWithOptions);

async function testPdfToPpt() {
    console.log("Testing PDF to PPT conversion with Impress filter...");
    try {
        const pdfBuffer = fs.readFileSync("valid-test.pdf");
        const options = {
            sofficeAdditionalArgs: ["--infilter=impress_pdf_import"]
        };

        const pptxBuffer = await convert(pdfBuffer, ".pptx", undefined, options);
        fs.writeFileSync("output_test.pptx", pptxBuffer);
        console.log("SUCCESS: PDF to PPT conversion worked. Result saved to output_test.pptx");
        return true;
    } catch (e) {
        console.error("PDF to PPT conversion failed:", e.message);
        return false;
    }
}

testPdfToPpt();
