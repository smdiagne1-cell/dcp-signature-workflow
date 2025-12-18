
import { Router } from 'express';
import multer from 'multer';
import { Bundle } from '../models/bundle';
import { BundleFile } from '../models/bundleFile';
import { saveLocal } from '../services/storage';
import { submitBundle, sendToCI } from '../services/workflow';

const upload = multer({ dest: process.env.UPLOAD_DIR || 'uploads' });
const router = Router();

router.post('/', async (req, res) => {
  const b = await Bundle.create({ ...req.body, status: 'DRAFT' });
  res.json(b);
});

router.post('/:id/files', upload.array('files'), async (req, res) => {
  const bundleId = req.params.id;
  const saves = [] as any[];
  for (const f of req.files as Express.Multer.File[]) {
    const url = await saveLocal(f);
    saves.push(await BundleFile.create({ bundle_id: bundleId, file_name: f.originalname, file_url: url, mime_type: f.mimetype }));
  }
  res.json(saves);
});

router.post('/:id/submit', async (req, res) => {
  const b = await submitBundle(req.params.id, (req as any).user?.id || 'system');
  res.json(b);
});

router.post('/:id/send-to-ci', async (req, res) => {
  const b = await sendToCI(req.params.id, (req as any).user?.id || 'system');
  res.json(b);
});

export default router;
