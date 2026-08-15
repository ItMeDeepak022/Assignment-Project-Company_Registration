const { companyModel } = require('../model/companyModel');
const { verifyCompanyService } = require('../services/verificationService');
const bcrypt = require('bcrypt');

const createCompany = async (req, res) => {
  try {
    const {
      companyName,
      registrationNumber,
      pan,
      email,
      phone,
      address,
      password,
      confirmPassword,
    } = req.body;

    const { id } = req.user;

     

    // Required fields
    if (
      !companyName ||
      !registrationNumber ||
      !pan ||
      !email ||
      !phone ||
      !address ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).send({
        status: false,
        message: 'All fields are required',
      });
    }

    // Password confirmation
    if (password !== confirmPassword) {
      return res.status(400).send({
        status: false,
        message: 'Password and confirm password do not match',
      });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).send({
        status: false,
        message: 'Password must be at least 6 characters',
      });
    }

    // Check company already created by this user
    const companyExists = await companyModel.findOne({
      userId: id,
    });

    if (companyExists) {
      return res.status(409).send({
        status: false,
        message: 'Company profile already exists',
      });
    }

    // Check registration number
    const registrationExists = await companyModel.findOne({
      registrationNumber,
    });

    if (registrationExists) {
      return res.status(409).send({
        status: false,
        message: 'Registration number already exists',
      });
    }

    // Check PAN
    const panExists = await companyModel.findOne({
      pan,
    });

    if (panExists) {
      return res.status(409).send({
        status: false,
        message: 'PAN already exists',
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create company
    const company = await companyModel.create({
      userId: id,
      companyName,
      registrationNumber,
      pan,
      email,
      phone,
      address,
      password: hashedPassword,
    });

    

    return res.status(201).send({
      status: true,
      message: 'Company profile created successfully',
      data: company,
    });
  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message,
    });
  }
};

const getCompanyProfile = async (req, res) => {
  try {
    let { id } = req.user;

    const company = await companyModel.findOne({
      userId: id,
    }).populate('userId','name email');


    if (!company) {
      return res.status(404).send({
        status: false,
        message: 'Company profile not found',
      });
    }

    return res.status(200).send({
      status: true,
      message: 'Company profile fetched successfully',
      data: company,
    });
  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message,
    });
  }
};

const updateCompany = async (req, res) => {
  try {
    const { companyName, phone, address, password, confirmPassword } = req.body;

    const company = await companyModel.findOne({
      userId: req.user.id,
    });

    if (!company) {
      return res.status(404).send({
        status: false,
        message: 'Company profile not found',
      });
    }

    // Company details update
    if (companyName) {
      company.companyName = companyName;
    }

    if (phone) {
      company.phone = phone;
    }

    if (address) {
      company.address = address;
    }

    // Password update
    if (password || confirmPassword) {
      // Both fields required
      if (!password || !confirmPassword) {
        return res.status(400).send({
          status: false,
          message: 'Password and confirm password are required',
        });
      }

      // Compare password
      if (password !== confirmPassword) {
        return res.status(400).send({
          status: false,
          message: 'Password and confirm password do not match',
        });
      }
      // Phone length
      if (phone.length < 10) {
        return res.status(400).send({
          status: false,
          message: 'Phone Number must be 10 digits',
        });
      }

      // Password length
      if (password.length < 6) {
        return res.status(400).send({
          status: false,
          message: 'Password must be at least 6 characters',
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      company.password = hashedPassword;
    }

    await company.save();

    return res.status(200).send({
      status: true,
      message: 'Company profile updated successfully',
    });
  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message,
    });
  }
};

const verifyCompany = async (req, res) => {
  try {
    let { id } = req.user;
    // Find logged-in user's company
    const company = await companyModel.findOne({
      userId: id,
    });

    if (!company) {
      return res.status(404).send({
        status: false,
        message: 'Company profile not found',
      });
    }

    // Already verified
    if (company.verificationStatus === 'Verified') {
      return res.status(400).send({
        status: false,
        message: 'Company is already verified',
      });
    }

    // Call verification service
    const result = await verifyCompanyService(company);

    // Update verification information
    company.verificationStatus = result.status;
    company.verificationResult = result;
    company.verificationDate = new Date();

    await company.save();

    return res.status(200).send({
      status: true,
      message: result.message,
      data: {
        verificationStatus: company.verificationStatus,
        verificationResult: company.verificationResult,
        verificationDate: company.verificationDate,
      },
    });
  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message,
    });
  }
};

module.exports = {
  createCompany,
  getCompanyProfile,
  updateCompany,
  verifyCompany,
};
