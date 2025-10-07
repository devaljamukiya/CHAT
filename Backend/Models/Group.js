const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const User = require('./user');

const Group = sequelize.define('Group', {
    group_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    group_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdby: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: {
        //     model: User,
        //     key: 'user_id'
        // }
    }
}, {
    tableName: 'Group',
    timestamps: true
});

Group.belongsTo(User, { foreignKey: 'createdby' });
User.hasMany(Group, { foreignKey: 'createdby' });

module.exports = Group;
