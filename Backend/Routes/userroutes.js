const express = require('express')
const { Registeruser, Loginuser, getalluser } = require('../Controller/usercontroller')
const auth = require('../middleware/auth')
const router = express.Router()

router.post('/register',Registeruser)
router.post('/Login',Loginuser)
router.post('/',auth,getalluser)

module.exports = router

