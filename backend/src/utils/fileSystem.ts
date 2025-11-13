import fs from 'fs';
import path from 'path';

export function createDirectories() {
  const dirs = [
    path.resolve(__dirname, '../../', process.env.UPLOAD_PATH || '../uploads'),
    path.resolve(__dirname, '../../', process.env.OUTPUT_PATH || '../output'),
    path.resolve(__dirname, '../../', 'temp')
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`📁 Created directory: ${dir}`);
    }
  });
}
