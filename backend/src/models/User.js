// src/models/User.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: {
      len: {
        args: [20, 60],
        msg: "Name must be between 20 and 60 characters.",
      },
    },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: {
        msg: "Must be a valid email address.",
      },
    },
  },
  address: {
    type: DataTypes.STRING(400),
    allowNull: false,
    validate: {
      len: {
        args: [1, 400],
        msg: "Address must be under 400 characters.",
      },
    },
  },
  password: {
    type: DataTypes.STRING(255), // bcrypt hash length ~60, so 255 is safe
    allowNull: false,
  },

  role: {
    type: DataTypes.ENUM("admin", "user", "owner"),
    allowNull: false,
    defaultValue: "user",
  },
});

module.exports = User;
