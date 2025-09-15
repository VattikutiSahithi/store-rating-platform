const sequelize = require("../config/db");
const User = require("./User");
const Store = require("./Store");
const Rating = require("./Rating");

const initDB = async () => {
  try {
    // Force sync: drops existing tables and recreates them
    await sequelize.sync({ force: true });
    console.log("✅ Database synced successfully with forced update!");
  } catch (err) {
    console.error("❌ Error syncing database:", err);
  }
};



module.exports = { sequelize, User, Store, Rating, initDB };
