
import { Bundle } from '../models/bundle';
import { Approval } from '../models/approval';
import { AuditLog } from '../models/auditLog';

export type Step = 'CHEF_COMPTABLE' | 'CFO' | 'CEO' | 'CONTROLE_INTERNE';
const sequence: Step[] = ['CHEF_COMPTABLE','CFO','CEO','CONTROLE_INTERNE'];

export async function submitBundle(bundleId: string, actorId: string) {
  const b = await Bundle.findByPk(bundleId);
  if (!b) throw new Error('Bundle introuvable');
  b.status = 'AWAIT_CHEF';
  await b.save();
  await AuditLog.create({ bundle_id: b.id, event: 'SUBMIT', payload: { actorId } });
  return b;
}

export async function decide(bundleId: string, step: Step, actorId: string, decision: 'APPROVE'|'REJECT', comment?: string) {
  const b = await Bundle.findByPk(bundleId);
  if (!b) throw new Error('Bundle introuvable');
  await Approval.create({ bundle_id: b.id, step, actor_id: actorId, decision, comment });

  if (decision === 'REJECT') {
    // Boucles de rejet
    switch(step) {
      case 'CHEF_COMPTABLE': b.status = 'RETURN_COMPTABLE'; break;
      case 'CFO': b.status = 'BACK_TO_CHEF'; break;
      case 'CEO': b.status = 'BACK_TO_CFO'; break;
      case 'CONTROLE_INTERNE': b.status = 'RETURN_COMPTABLE'; break;
    }
    await b.save();
    await AuditLog.create({ bundle_id: b.id, event: 'REJECT', payload: { step, actorId, comment } });
    return b;
  }

  // APPROVE → step suivant
  const idx = sequence.indexOf(step);
  if (idx < 0) throw new Error('Step invalide');
  if (idx === sequence.length - 1) {
    b.status = 'CI_OK'; // CI validé → prêt pour trésorerie/archivage
  } else {
    const next = sequence[idx + 1];
    b.status = next === 'CFO' ? 'AWAIT_CFO' : next === 'CEO' ? 'AWAIT_CEO' : 'AWAIT_CI';
  }
  await b.save();
  await AuditLog.create({ bundle_id: b.id, event: 'APPROVE', payload: { step, actorId } });
  return b;
}

export async function sendToCI(bundleId: string, actorId: string) {
  const b = await Bundle.findByPk(bundleId);
  if (!b) throw new Error('Bundle introuvable');
  b.status = 'AWAIT_CI';
  await b.save();
  await AuditLog.create({ bundle_id: b.id, event: 'SEND_TO_CI', payload: { actorId } });
  return b;
}
