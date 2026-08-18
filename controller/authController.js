let jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { userModel } = require('../model/authModel');

let createData = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.send({
        status: false,
        message: 'Name, email and password are required',
      });
    }

    if (password.length < 6) {
      return res.send({
        status: false,
        message: 'Password must be at least 6 characters long',
      });
    }

    // Check email already exists
    const existingAdmin = await userModel.findOne({ email });

    if (existingAdmin) {
      return res.send({
        status: false,
        message: 'Email already exists',
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const data = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    res.send({
      status: true,
      message: 'Registration successful',
      data,
    });
  } catch (error) {
    res.send({
      status: false,
      message: error.message,
    });
  }
};

let loginData = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.send({
        status: false,
        message: 'Email and password required',
      });
    }

    // Check email in database
    const admin = await userModel.findOne({ email });

    if (!admin) {
      return res.send({
        status: false,
        message: 'Email does not exist',
      });
    }

    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.send({
        status: false,
        message: 'Invalid password',
      });
    }

    // Create JWT token
    const token = jwt.sign(
      {
        id: admin._id,
        email: admin.email,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: '7d',
      }
    );

    res.send({
      status: true,
      message: 'Login successful',
      token: token,
    });
  } catch (error) {
    res.send({
      status: false,
      message: error.message,
    });
  }
};

let getData = async (req, res) => {
  let { id } = req.user;
  let data = await userModel.find({_id:id}).select('name email');

  res.send({
    status: true,
    data,
  });
};

let securityToken = async (req, res) => {
  res.send({
    status: true,
    message: 'token varified successfull',
  });
};
module.exports = { createData, loginData, securityToken ,getData};
