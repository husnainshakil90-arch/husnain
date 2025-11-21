const express = require('express');
const {
    registerUser,
    loginUser,
    listUsers
} = require('../controllers/userController');

const router = express.Router();

router.post('/createuser', registerUser);
router.post('/login', loginUser);
router.get('/users', listUsers);

module.exports = router;

