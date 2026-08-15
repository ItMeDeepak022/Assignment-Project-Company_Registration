let express = require('express');
const { createData, loginData, securityToken } = require('../controller/authController');
const { authMiddleware } = require('../middleware/auth');

let userRoute = express();

// http//:localhost:1000/api/comany/user-auth/register

userRoute.post('/register',createData);
userRoute.post('/login',loginData);
userRoute.get('/verifytoken',authMiddleware,securityToken);

module.exports = { userRoute };
