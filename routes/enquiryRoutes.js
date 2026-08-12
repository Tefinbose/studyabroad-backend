const express = require("express");

const router = express.Router();

const jwtMiddleware = require("../middleware/jwtMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  createEnquiry,
  getAllEnquiries,
  deleteEnquiry,
} = require("../controllers/enquiryController");


// USER - Create enquiry
router.post(
  "/enquiries",
  jwtMiddleware,
  createEnquiry
);


// ADMIN - Get all enquiries
router.get(
  "/enquiries",
  jwtMiddleware,
  adminMiddleware,
  getAllEnquiries
);


// ADMIN - Delete enquiry
router.delete(
  "/enquiries/:id",
  jwtMiddleware,
  adminMiddleware,
  deleteEnquiry
);


module.exports = router;