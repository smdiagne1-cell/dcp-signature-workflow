
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class User extends Model {}

User.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  display_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  aad_object_id: { type: DataTypes.STRING, allowNull: true, unique: true }
}, { sequelize, tableName: 'users' });
