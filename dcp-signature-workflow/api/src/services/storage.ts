
import fs from 'fs';
import path from 'path';

export async function saveLocal(file: Express.Multer.File) {
  const dir = process.env.UPLOAD_DIR || 'uploads';
  const target = path.join(dir, file.originalname);
  fs.renameSync(file.path, target);
  return `/uploads/${file.originalname}`;
}
