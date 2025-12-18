
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class SlaRule extends Model {}

SlaRule.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  key: { type: DataTypes.STRING, unique: true },
  value_hours: { type: DataTypes.INTEGER },
  value_days: { type: DataTypes.INTEGER }
}, { sequelize, tableName: 'sla_rules' });
