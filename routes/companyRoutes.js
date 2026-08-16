const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const {
  createCompany,
  getCompanyProfile,
  updateCompany,
  verifyCompany,
} = require('../controller/companyController');
const companyRoute = express.Router();

// http//:localhost:1000/api/company/create-profile

companyRoute.post('/create-profile', authMiddleware, createCompany);

companyRoute.get('/get-profile', authMiddleware, getCompanyProfile);

companyRoute.put('/update-profile/:companyId', authMiddleware, updateCompany);

companyRoute.post("/verify/:companyId", authMiddleware,verifyCompany);

module.exports = { companyRoute };
