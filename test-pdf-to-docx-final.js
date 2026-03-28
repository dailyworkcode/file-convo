const libre = require("libreoffice-convert");
const { promisify } = require("util");
const { exec } = require("child_process");
const { Document, Packer, Paragraph, TextRun } = require("docx");
const fs = require("fs");
const path = require("path");
const os = require("os");

const convert = promisify(libre.convertWithOptions);
const execPromise = promisify(exec);

async function testLibre() {
    console.log("Testing LibreOffice conversion with filter...");
    try {
        const pdfBuffer = fs.readFileSync("valid-test.pdf");
        const options = {
            sofficeAdditionalArgs: ["--infilter=writer_pdf_import"]
        };
        const docxBuffer = await convert(pdfBuffer, ".docx", undefined, options);
        fs.writeFileSync("output_libre.docx", docxBuffer);
        console.log("SUCCESS: LibreOffice conversion worked. Result saved to output_libre.docx");
        return true;
    } catch (e) {
        console.error("LibreOffice conversion failed:", e.message);
        return false;
    }
}

async function testFallback() {
    console.log("\nTesting Fallback conversion (pdftotext + docx)...");
    try {
        const pdfBuffer = fs.readFileSync("valid-test.pdf");
        const tempPdfPath = path.join(os.tmpdir(), `input-${Date.now()}.pdf`);
        fs.writeFileSync(tempPdfPath, pdfBuffer);

        try {
            const { stdout } = await execPromise(`pdftotext "${tempPdfPath}" -`);
            console.log("pdftotext extracted length:", stdout.length);

            const doc = new Document({
                sections: [{
                    properties: {},
                    children: stdout.split('\n').map(line =>
                        new Paragraph({
                            children: [new TextRun(line)],
                        })
                    ),
                }],
            });

            const buffer = await Packer.toBuffer(doc);
            fs.writeFileSync("output_fallback.docx", buffer);
            console.log("SUCCESS: Fallback conversion worked. Result saved to output_fallback.docx");
            return true;
        } finally {
            if (fs.existsSync(tempPdfPath)) {
                fs.unlinkSync(tempPdfPath);
            }
        }
    } catch (e) {
        console.error("Fallback conversion failed:", e);
        return false;
    }
}

async function runTests() {
    const libreOk = await testLibre();
    const fallbackOk = await testFallback();

    if (libreOk || fallbackOk) {
        console.log("\nVERIFICATION COMPLETE: At least one conversion method works!");
    } else {
        console.log("\nVERIFICATION FAILED: All conversion methods failed.");
    }
}

runTests();
