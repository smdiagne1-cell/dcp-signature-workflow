
import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index';

export class Bundle extends Model {}

Bundle.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  vendor_name: { type: DataTypes.STRING },
  invoice_number: { type: DataTypes.STRING },
  amount: { type: DataTypes.DECIMAL(18,2) },
  currency: { type: DataTypes.STRING(3), defaultValue: 'XOF' },
  sap_po: { type: DataTypes.STRING },
  sap_grn: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'DRAFT' },
  created_by: { type: DataTypes.UUID },
}, { sequelize, tableName: 'bundles' });
