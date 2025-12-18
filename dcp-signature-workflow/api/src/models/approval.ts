
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class Approval extends Model {}

Approval.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  bundle_id: { type: DataTypes.UUID, allowNull: false },
  step: { type: DataTypes.STRING, allowNull: false },
  actor_id: { type: DataTypes.UUID, allowNull: false },
  decision: { type: DataTypes.STRING, allowNull: false },
  comment: { type: DataTypes.TEXT }
}, { sequelize, tableName: 'approvals' });
