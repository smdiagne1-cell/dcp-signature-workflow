
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class BundleFile extends Model {}

BundleFile.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  bundle_id: { type: DataTypes.UUID, allowNull: false },
  file_name: { type: DataTypes.STRING },
  file_url: { type: DataTypes.STRING },
  mime_type: { type: DataTypes.STRING }
}, { sequelize, tableName: 'bundle_files' });
