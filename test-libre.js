const libre = require("libreoffice-convert");
const path = require("path");
const fs = require("fs");
const { promisify } = require("util");

const convert = promisify(libre.convertWithOptions);

async function test() {
    try {
        console.log("Reading dummy PDF...");
        const pdfBuffer = fs.readFileSync("input.pdf");
        console.log("Converting...");
        const docxBuffer = await convert(pdfBuffer, "docx", undefined, { fileName: "input.pdf" });
        console.log("Success! Result size:", docxBuffer.length);
        fs.writeFileSync("output.docx", docxBuffer);
    } catch (e) {
        console.error("Conversion failed:", e);
    }
}

test();
