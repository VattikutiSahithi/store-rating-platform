// src/config/db.js
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("store_rating_db", "postgres", "1234", {
  host: "localhost",
  dialect: "postgres",
  logging: false, // disable logs in console
});

module.exports = sequelize;
