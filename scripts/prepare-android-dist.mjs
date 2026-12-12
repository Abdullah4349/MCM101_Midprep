import fs from 'fs';
import path from 'path';

const rawSourceAssets = path.resolve(process.cwd(), 'dist', 'assets', 'aistudio');

if (fs.existsSync(rawSourceAssets)) {
  fs.rmSync(rawSourceAssets, { recursive: true, force: true });
  console.log('Removed unused raw PDF source assets from dist/assets/aistudio to keep APK lightweight.');
}
