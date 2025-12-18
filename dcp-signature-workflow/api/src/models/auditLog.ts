
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class AuditLog extends Model {}

AuditLog.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  bundle_id: { type: DataTypes.UUID },
  event: { type: DataTypes.STRING },
  payload: { type: DataTypes.JSON },
}, { sequelize, tableName: 'audit_log' });
