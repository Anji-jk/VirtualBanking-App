import { Model, DataTypes } from 'sequelize';

export default class LoanAccount extends Model {
  static associate(models) {
    LoanAccount.belongsTo(models.Account, { foreignKey: 'accountNumber' });
    LoanAccount.belongsTo(models.LoanRequest, { foreignKey: 'requestId' });
    LoanAccount.hasMany(models.LoanEmiSchedule, { foreignKey: 'accountNumber' });
  }
}

export const initLoanAccount = (sequelize) => {
  LoanAccount.init(
    {
      accountNumber: {
        type: DataTypes.STRING(16),
        primaryKey: true,
      },
      requestId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
      },
      totalLoanAmount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      interestRate: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
      },
      tenureMonths: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      emiAmount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      remainingBalance: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'ongoing', 'suspended'),
        defaultValue: 'active',
      },
      disbursedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'LoanAccount',
      tableName: 'Loan_Accounts',
      freezeTableName: true,
      underscored: true,
      timestamps: false,
    }
  );

  return LoanAccount;
};
