'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Add 'channel' column if it doesn't exist
    const tableInfo = await queryInterface.describeTable('savings_transactions');
    if (!tableInfo.channel) {
      await queryInterface.addColumn('savings_transactions', 'channel', {
        type: Sequelize.ENUM('UPI', 'IMPS', 'NEFT', 'RTGS', 'ATM', 'BRANCH'),
        allowNull: false,
        defaultValue: 'UPI',
      });
    }

    // 2. Expand 'transaction_type' ENUM
    await queryInterface.changeColumn('savings_transactions', 'transaction_type', {
      type: Sequelize.ENUM('deposit', 'withdrawal', 'debit', 'credit'),
      allowNull: false,
    });

    // 3. Drop existing UNIQUE constraint on reference_number safely
    try {
      await queryInterface.sequelize.query(
        'ALTER TABLE savings_transactions DROP INDEX reference_number;'
      );
    } catch (e) {
      // Ignore if index name is different or already dropped
    }

    // 4. Create the composite index
    try {
      await queryInterface.addIndex(
        'savings_transactions',
        ['reference_number', 'account_number'],
        {
          unique: true,
          name: 'unique_ref_per_account',
        }
      );
    } catch (e) {
      // Ignore if index already exists
    }
  },

  async down(queryInterface, Sequelize) {
    // 1. Safely drop composite index if present
    try {
      await queryInterface.removeIndex('savings_transactions', 'unique_ref_per_account');
    } catch (e) {
      // Index did not exist, proceed
    }

    // 2. Re-add single column unique constraint
    try {
      await queryInterface.addConstraint('savings_transactions', {
        fields: ['reference_number'],
        type: 'unique',
        name: 'reference_number',
      });
    } catch (e) {
      // Ignore if already exists
    }

    // 3. Revert ENUM values
    await queryInterface.changeColumn('savings_transactions', 'transaction_type', {
      type: Sequelize.ENUM('deposit', 'withdrawal'),
      allowNull: false,
    });

    // 4. Drop 'channel' column
    if (tableInfo.channel) {
      await queryInterface.removeColumn('savings_transactions', 'channel');
    }
  },
};