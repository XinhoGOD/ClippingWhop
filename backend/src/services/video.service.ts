import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

const OUTPUT_PATH = process.env.OUTPUT_PATH || '../output';

export async function processClipFile(clip: any, sourceVideoPath: string): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      // Update clip status to processing
      clip.status = 'processing';
      await clip.save();

      // Create output directory if it doesn't exist
      const outputDir = path.resolve(__dirname, '../../', OUTPUT_PATH);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      // Generate unique filename
      const outputFileName = `${uuidv4()}.mp4`;
      const outputPath = path.join(outputDir, outputFileName);

      // Extract clip using ffmpeg
      ffmpeg(sourceVideoPath)
        .setStartTime(clip.startTime)
        .setDuration(clip.duration)
        .output(outputPath)
        .videoCodec('libx264')
        .audioCodec('aac')
        .on('start', (commandLine) => {
          console.log('FFmpeg command:', commandLine);
        })
        .on('progress', (progress) => {
          console.log(`Processing: ${progress.percent?.toFixed(2)}% done`);
        })
        .on('end', async () => {
          console.log('✅ Clip processing completed:', outputPath);
          // Update clip status to completed
          clip.status = 'completed';
          clip.outputPath = outputPath;
          await clip.save();
          resolve(outputPath);
        })
        .on('error', async (err) => {
          console.error('❌ Error processing clip:', err);
          // Update clip status to error
          clip.status = 'error';
          clip.errorMessage = err.message;
          await clip.save();
          reject(err);
        })
        .run();
    } catch (error) {
      reject(error);
    }
  });
}

export async function extractVideoFrames(videoPath: string, count: number = 5): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const outputDir = path.resolve(__dirname, '../../', 'temp', 'frames');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const framePattern = path.join(outputDir, `frame-${uuidv4()}-%d.jpg`);
    const frames: string[] = [];

    ffmpeg(videoPath)
      .screenshots({
        count,
        folder: outputDir,
        filename: framePattern
      })
      .on('end', () => {
        resolve(frames);
      })
      .on('error', (err) => {
        reject(err);
      });
  });
}
