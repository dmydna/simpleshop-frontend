import fs from 'node:fs';
import path from 'node:path';

const enabled = process.env.ENABLE_MOCK_API === 'true';
const mainPath = path.resolve('src/main.jsx');
const cacheRoot = path.resolve('.cache');
const backupPath = path.join(cacheRoot, 'main.normal.jsx');
const mockMainPath = path.join(cacheRoot, 'mock-api', 'main.mock.jsx');

if (enabled) {
  fs.mkdirSync(cacheRoot, { recursive: true });
  if (!fs.existsSync(mockMainPath)) {
    throw new Error('ENABLE_MOCK_API=true, pero no existe .cache/mock-api/main.mock.jsx');
  }
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(mainPath, backupPath);
  }
  fs.copyFileSync(mockMainPath, mainPath);
  console.log('[prepare-mock] src/main.jsx reemplazado por el del mock.');
} else if (fs.existsSync(backupPath)) {
  fs.copyFileSync(backupPath, mainPath);
  fs.rmSync(backupPath, { force: true });
  if (fs.existsSync(cacheRoot) && fs.readdirSync(cacheRoot).length === 0) {
    fs.rmSync(cacheRoot, { recursive: true, force: true });
  }
  console.log('[prepare-mock] src/main.jsx restaurado a su versión normal.');
}
