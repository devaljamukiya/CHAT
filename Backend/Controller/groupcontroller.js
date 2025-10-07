const { where } = require('sequelize');
const Group = require('../Models/Group')
const GroupMember = require('../Models/Groupmember')


const creategroup = async (req, res) => {
  try {
    const { group_name, user_id } = req.body;
    const createdBy = req.user.id;

    const creategroup = await Group.create({
      group_name,
      createdby: createdBy,
    });
    console.log(creategroup)

    await GroupMember.create({
      groupid: creategroup.group_id,
      userid: createdBy,
    });

    if (Array.isArray(user_id)) {
      const membersToAdd = user_id.map((uid) => ({
        groupid: creategroup.group_id,
        userid: uid,
      }));

      await GroupMember.bulkCreate(membersToAdd);
    }

    res.status(201).json({ message: "Group created successfully", group: creategroup });

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Group creating error", error: error.message });
  }
};


const addmember = async (req, res) => {
  try {
    const { groupid, userid } = req.body

    const existinguser = await GroupMember.findOne({ where: { groupid, userid } })
    if (existinguser) {
      return res.status(403).json({ message: 'alerady add user' })
    }

    const adduser = await GroupMember.create({
      groupid,
      userid
    })
    res.json({ message: 'user add success', adduser })
  }
  catch (error) {
    res.status(500).json({ message: 'user add in error', error: error.message })
  }
}

const deleteGroup = async (req, res) => {
  try {
    const { groupid } = req.params
    const group = await Group.findByPk(groupid)

    if (!group || group.createdby !== req.user.id) {
      return res.json({ message: 'error delete group' })
    }

    await GroupMember.destroy({ where: { groupid: groupid } })
    await group.destroy()

    res.json({ message: 'delete group succesfully' })

  }
  catch (error) {
    res.status(500).json({ message: 'group deleting error', error: error.message })
  }
}
const getallgroup = async (req, res) => {
  try {
      const group = await Group.findAll({
      include: [
        {
          model: GroupMember,
          where: { userid:req.user.id },
          attributes: []
        }
      ]
    })
      if (!group) {
          return res.json({ message: 'group are not found' })
      }
      res.json(group)
  }
  catch (error) {
      res.status(500).json({ message: 'group getting error', error: error.message })
  }


}

module.exports = {
  creategroup,
  addmember,
  deleteGroup,
  getallgroup
}