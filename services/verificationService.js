const verifyCompanyService = async (company) => {
  try {
    // Mock verification logic

    if (!company.registrationNumber || !company.pan) {
      return {
        success: false,
        status: "Rejected",
        message: "Invalid company details",
      };
    }

    // Dummy verification
    return {
      success: true,
      status: "Verified",
      message: "Company verified successfully",
      data: {
        companyName: company.companyName,
        registrationNumber: company.registrationNumber,
        pan: company.pan,
      },
    };
  } catch (error) {
    throw new Error("Verification service failed");
  }
};

module.exports = {verifyCompanyService};