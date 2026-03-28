try {
    console.log("Checking imports...");
    const libre = require("libreoffice-convert");
    const { PDFParse } = require("pdf-parse");
    const { Document, Packer, Paragraph, TextRun } = require("docx");
    console.log("Imports successful!");

    console.log("Checking PDFParse export...");
    console.log("PDFParse:", typeof PDFParse);
    if (typeof PDFParse !== 'function') {
        console.log("Warning: PDFParse is not a function/class. It is a:", typeof PDFParse);
    }

    console.log("Checking libreoffice-convert export...");
    console.log("libre.convert:", typeof libre.convert);
} catch (e) {
    console.error("Import/Check failed:", e.message);
    console.error(e.stack);
}
