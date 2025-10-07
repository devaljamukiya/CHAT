const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const User = require('./user');
const Group = require('./Group');

const Message = sequelize.define('Message', {
    message: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    senderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: {
        //     model: User,
        //     key: 'user_id'
        // }
    },
    receiverId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        // references: {
        //     model: User,
        //     key: 'user_id'
        // }
    },
    groupId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        // references: {
        //     model: Group,
        //     key: 'group_id'
        // }
    }
}, {
    tableName: 'Message',
    timestamps: true,
})

Message.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });
Message.belongsTo(User, { as: 'receiver', foreignKey: 'receiverId' });
Message.belongsTo(Group, { foreignKey: 'groupId' });
User.hasMany(Message,{foreignKey:'senderId'})

module.exports = Message;
