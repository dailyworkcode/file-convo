const fs = require('fs');

async function debugAPI() {
    const pdfPath = 'test.pdf';
    if (!fs.existsSync(pdfPath)) {
        fs.writeFileSync(pdfPath, '%PDF-1.4\n1 0 obj\n<< /Title (Test) >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF');
    }

    const fileContent = fs.readFileSync(pdfPath);
    const blob = new Blob([fileContent], { type: 'application/pdf' });
    const fd = new FormData();
    fd.append('file', blob, 'test.pdf');
    fd.append('action', 'pdf-to-doc');

    console.log("Sending request to http://localhost:3000/api/convert ...");
    try {
        const response = await fetch('http://localhost:3000/api/convert', {
            method: 'POST',
            body: fd
        });

        console.log("Response status:", response.status);
        const text = await response.text();
        console.log("Response body preview:", text.substring(0, 500));

        try {
            const json = JSON.parse(text);
            console.log("Parsed JSON:", json);
        } catch (e) {
            console.log("Failed to parse JSON (HTML error page received)");
        }
    } catch (error) {
        console.error("Fetch error:", error.message);
    }
}

debugAPI();
