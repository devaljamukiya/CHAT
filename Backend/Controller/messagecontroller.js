const Group = require('../Models/Group');
const GroupMember = require('../Models/Groupmember');
const Message = require('../Models/message');
const { Op, where } = require('sequelize');
const User = require('../Models/user');


const sendMessage = async (req, res) => {
    try {
        const { receiverId, message } = req.body;

        if (!receiverId || !message) {
            return res.status(400).json({ message: 'receiverId and message are required' });
        }

        const msg = await Message.create({
            senderId: req.user.id,
            receiverId,
            message,
        });

        res.status(201).json({ message: 'Message sent', data: msg });
    } catch (error) {
        res.status(500).json({ message: 'Send message error', error: error.message });
    }
};

const getMessage = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({ message: 'userId is required' });
        }

        const messages = await Message.findAll({
            where: {
                [Op.or]: [
                    { senderId: req.user.id, receiverId: userId },
                    { senderId: userId, receiverId: req.user.id }
                ]
            },
            order: [['createdAt', 'ASC']]
        });

        res.status(200).json({ message: 'Messages fetched', data: messages });
    } catch (error) {
        res.status(500).json({ message: 'Get message error', error: error.message });
    }
};

// Group messaging
const groupsendMessage = async (req, res) => {
    try {
        const { groupId, message } = req.body;

        if (!groupId || !message) {
            return res.status(400).json({ message: 'groupId and message are required' });
        }

        const member = await GroupMember.findOne({
            where: { groupId, userId: req.user.id }
        });

        if (!member) {
            return res.status(403).json({ message: 'You are not a member of this group' });
        }

        const msg = await Message.create({
            senderId: req.user.id,
            groupId,
            message,
        });

        res.status(201).json({ message: 'Message sent to group', data: msg });
    } catch (error) {
        res.status(500).json({ message: 'Group message sending error', error: error.message });
    }
};

const groupgetMessage = async (req, res) => {
    try {
        const { groupId } = req.body;

        if (!groupId) {
            return res.status(400).json({ message: 'groupId is required' });
        }

        const member = await GroupMember.findOne({
            where: { groupId, userId: req.user.id }
        });

        if (!member) {
            return res.status(403).json({ message: 'You are not a member of this group' });
        }

        const messages = await Message.findAll({
            where: { groupId },
            order: [['createdAt', 'ASC']]
        });

        res.status(200).json({ message: 'Group messages fetched', data: messages });
    } catch (error) {
        res.status(500).json({ message: 'Group get messages error', error: error.message });
    }
};

module.exports = {
    sendMessage,
    getMessage,
    groupsendMessage,
    groupgetMessage,
};
