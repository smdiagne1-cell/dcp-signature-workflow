
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';
import { User } from './user';
import { Role } from './role';

export class UserRole extends Model {}

UserRole.init({
  user_id: { type: DataTypes.UUID, allowNull: false, references: { model: User, key: 'id' } },
  role_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: Role, key: 'id' } }
}, { sequelize, tableName: 'user_roles', indexes: [{ unique: true, fields: ['user_id','role_id'] }] });
