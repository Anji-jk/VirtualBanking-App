'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Remove AUTO_INCREMENT from transaction_id while keeping it as INT
    await queryInterface.sequelize.query(`
      ALTER TABLE savings_transactions MODIFY transaction_id INT NOT NULL;
    `);

    // 2. Modify transaction_id column to VARCHAR(50) without defining a new PRIMARY KEY constraint
    await queryInterface.sequelize.query(`
      ALTER TABLE savings_transactions MODIFY transaction_id VARCHAR(50) NOT NULL;
    `);
  },

  async down(queryInterface, Sequelize) {
    // Revert back to INT AUTO_INCREMENT
    await queryInterface.sequelize.query(`
      ALTER TABLE savings_transactions MODIFY transaction_id INT NOT NULL AUTO_INCREMENT;
    `);
  },
};