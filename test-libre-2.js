const libre = require("libreoffice-convert");
const path = require("path");
const fs = require("fs");
const { promisify } = require("util");

const convert = promisify(libre.convertWithOptions);

async function test() {
    try {
        // Create a dummy docx if needed (or just use a buffer that looks like one, but docx is a zip)
        // Actually, let's see if we have a real docx in the system or just use a dummy text file
        console.log("Reading dummy file...");
        const buffer = Buffer.from("This is a test document");
        console.log("Converting to PDF...");
        // LibreOffice can often convert text files to PDF
        const pdfBuffer = await convert(buffer, "pdf", undefined, { fileName: "test.txt" });
        console.log("Success! Result size:", pdfBuffer.length);
        fs.writeFileSync("output.pdf", pdfBuffer);
    } catch (e) {
        console.error("Conversion failed:", e);
    }
}

test();
