'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('customer_id_sequences', {
      year: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
      last_number: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    });

    // Add the display-facing code to Customers — separate from the actual PK.
    await queryInterface.addColumn('Customers', 'customer_code', {
      type: Sequelize.STRING(20),
      allowNull: true, // filled in at creation time, but keep nullable for safety
      unique: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('Customers', 'customer_code');
    await queryInterface.dropTable('customer_id_sequences');
  },
};
