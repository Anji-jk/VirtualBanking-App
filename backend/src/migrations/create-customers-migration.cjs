"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Customers", {
      customer_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      first_name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      last_name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      email: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },

      phone_number: {
        type: Sequelize.STRING(10),
        allowNull: false,
        unique: true,
      },

      password: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      last_login_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      date_of_birth: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      aadhaar_id: {
        type: Sequelize.STRING(12),
        allowNull: false,
        unique: true,
      },

      address: {
        type: Sequelize.TEXT,
        allowNull: false,
      },

      city: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      state: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      country: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      postal_code: {
        type: Sequelize.STRING(6),
        allowNull: false,
      },

      kyc_file_path: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      intended_account_type: {
        type: Sequelize.ENUM("savings", "loan"),
        allowNull: false,
      },

      status: {
        type: Sequelize.ENUM("active", "suspended", "pending"),
        allowNull: false,
        defaultValue: "pending",
      },

      must_reset_password: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Customers");
  },
};