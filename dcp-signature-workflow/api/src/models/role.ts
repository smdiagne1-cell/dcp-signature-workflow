
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class Role extends Model {}

Role.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  code: { type: DataTypes.STRING, unique: true, allowNull: false },
  label: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, tableName: 'roles' });
