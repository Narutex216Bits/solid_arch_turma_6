const router = require('express').Router()

const { verify } = require('jsonwebtoken')
const UserController = require('../controllers/UserController')

const verifyToken = require('../helpers/verify-token')

router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.get('/checkuser', UserController.checkUser)
router.get('/:id', UserController.getUserById)
router.patch('/edit/:id', verifyToken, UserController.editUser)
verifyToken,
imageUpload.single('image'),

module.exports = router