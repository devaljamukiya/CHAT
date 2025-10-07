const express = require('express')

const auth = require('../middleware/auth')
const { sendMessage, getMessage, groupsendMessage, groupgetMessage } = require('../Controller/messagecontroller')
const router = express.Router()

router.post('/send', auth, sendMessage)
router.post('/get',auth,getMessage)

//group message
router.post('/group/send',auth,groupsendMessage)
router.post('/group/get',auth,groupgetMessage)

module.exports = router 