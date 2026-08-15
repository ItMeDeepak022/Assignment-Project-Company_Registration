let express = require('express');
const { userRoute } = require('./userRoute');

let authRoute = express.Router();

// http//:localhost:1000/api/
authRoute.use('/user-auth',userRoute)



module.exports = { authRoute };
