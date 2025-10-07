const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');

const User = sequelize.define('User', {
    user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    isAvatarImageSet: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    avatarImage: {
        type: DataTypes.STRING,
        defaultValue: '',
    }
}, {
    tableName: 'User',
    timestamps: true,
});

module.exports = User;
