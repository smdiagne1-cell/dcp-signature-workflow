
import { Router } from 'express';
import { decide, Step } from '../services/workflow';

const router = Router();

router.post('/:bundleId/decide', async (req, res) => {
  const { step, decision, comment } = req.body as { step: Step, decision: 'APPROVE'|'REJECT', comment?: string };
  const b = await decide(req.params.bundleId, step, (req as any).user?.id || 'system', decision, comment);
  res.json(b);
});

export default router;
