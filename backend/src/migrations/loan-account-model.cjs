'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Loan_Accounts', 'request_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      unique: true,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'total_loan_amount', {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: true,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'interest_rate', {
      type: Sequelize.DECIMAL(5, 2),
      allowNull: true,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'tenure_months', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'emi_amount', {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: true,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'remaining_balance', {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Loan_Accounts', 'request_id', {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'total_loan_amount', {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'interest_rate', {
      type: Sequelize.DECIMAL(5, 2),
      allowNull: false,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'tenure_months', {
      type: Sequelize.INTEGER,
      allowNull: false,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'emi_amount', {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
    });

    await queryInterface.changeColumn('Loan_Accounts', 'remaining_balance', {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
    });
  }
};