import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const execPromise = promisify(exec);

export async function convertVideo(buffer: Buffer, outputFormat: 'mp4' | 'webm'): Promise<Buffer> {
    const tempDir = os.tmpdir();
    const inputPath = path.join(tempDir, `input_${Date.now()}`);
    const outputPath = path.join(tempDir, `output_${Date.now()}.${outputFormat}`);

    try {
        await fs.writeFile(inputPath, buffer);

        // ffmpeg command
        // For webm to mp4: ffmpeg -i input.webm -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k output.mp4
        // For mp4 to webm: ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus output.webm
        
        let command = `ffmpeg -i "${inputPath}" `;
        if (outputFormat === 'mp4') {
            command += `-c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k -y "${outputPath}"`;
        } else {
            command += `-c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus -y "${outputPath}"`;
        }

        await execPromise(command);

        const resultBuffer = await fs.readFile(outputPath);
        return resultBuffer;
    } finally {
        // Cleanup
        try {
            await fs.unlink(inputPath);
            await fs.unlink(outputPath);
        } catch (e) {
            // Ignore cleanup errors
        }
    }
}
