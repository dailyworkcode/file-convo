import sharp from 'sharp';

interface ResizeOptions {
    resizeMode?: 'ratio' | 'dimensions';
    percentage?: number;
    width?: number;
    height?: number;
    quality?: number;
}

export async function convertImage(
    buffer: Buffer, 
    format: 'png' | 'jpeg' | 'webp', 
    options: ResizeOptions = {}
): Promise<Buffer> {
    let image = sharp(buffer);
    
    if (options.resizeMode === 'ratio' && options.percentage) {
        const metadata = await image.metadata();
        if (metadata.width && metadata.height) {
            const newWidth = Math.round(metadata.width * (options.percentage / 100));
            image = image.resize({ width: newWidth });
        }
    } else if (options.resizeMode === 'dimensions') {
        if (options.width || options.height) {
            image = image.resize({
                width: options.width || undefined,
                height: options.height || undefined,
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            });
        }
    }

    const quality = options.quality || 80;

    switch (format) {
        case 'png':
            return await image.png({ quality }).toBuffer();
        case 'jpeg':
            return await image.jpeg({ quality }).toBuffer();
        case 'webp':
            return await image.webp({ quality }).toBuffer();
        default:
            throw new Error(`Unsupported format: ${format}`);
    }
}
