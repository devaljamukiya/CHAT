const { DataTypes } = require('sequelize')
const sequelize = require('../Config/db')
const Group = require('./Group')
const User = require('./user')

const GroupMember = sequelize.define('GroupMember', {
    groupid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: {
        //     model: Group,
        //     key: 'group_id'
        // },
    },
    userid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: {
        //     model: User,
        //     key: 'user_id'
        // }
    }
}, {
    tableName: 'GroupMember',
    timestamps: true,
   

})

GroupMember.belongsTo(User, { foreignKey: 'userid' });
GroupMember.belongsTo(Group, { foreignKey: 'groupid' });

User.hasMany(GroupMember, { foreignKey: 'userid' });
Group.hasMany(GroupMember, { foreignKey: 'groupid' });

module.exports = GroupMember