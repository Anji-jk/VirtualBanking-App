import { Model, DataTypes } from 'sequelize';

export default class SavingsTransaction extends Model {
  static associate(models) {
    SavingsTransaction.belongsTo(models.SavingsAccount, { foreignKey: 'accountNumber' });
  }
}

export const initSavingsTransaction = (sequelize) => {
  SavingsTransaction.init(
    {
      transactionId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      accountNumber: {
        type: DataTypes.STRING(16),
        allowNull: false,
      },
      transactionType: {
        type: DataTypes.ENUM('deposit', 'withdrawal'),
        allowNull: false,
      },
      amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      balanceAfter: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      referenceNumber: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      description: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('completed', 'failed'),
        defaultValue: 'completed',
      },
    },
    {
      sequelize,
      modelName: 'SavingsTransaction',
      tableName: 'Savings_Transactions',
      freezeTableName: true,
      underscored: true,
      timestamps: true,
      updatedAt: false,
    }
  );

  return SavingsTransaction;
};
