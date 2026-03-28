console.log("Starting import test...");

try {
    console.log("Importing libreoffice-convert...");
    const libre = require("libreoffice-convert");
    console.log("Success.");

    console.log("Importing pdf-parse...");
    // Since it's ESM, we might need dynamic import in CJS script or just run it as ESM
    // But let's try require first (if it has a CJS fallback)
    try {
        const pdf = require("pdf-parse");
        console.log("Success (CJS).");
    } catch (e) {
        console.log("CJS import failed, which is expected for ESM-only packages.");
    }

    console.log("Importing docx...");
    const docx = require("docx");
    console.log("Success.");

    console.log("All basic requires done.");
} catch (e) {
    console.error("CRASH during import:", e);
}
