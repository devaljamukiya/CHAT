const express = require('express')
const auth = require('../middleware/auth')
const { creategroup, addmember, deleteGroup, getallgroup } = require('../Controller/groupcontroller')
const router = express.Router()


router.post('/create',auth,creategroup)
router.post('/user',auth,addmember)
router.delete('/:groupid',auth,deleteGroup)
router.post('/',auth,getallgroup)

module.exports = router

