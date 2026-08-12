    const Enquiry = require("../models/Enquiry");


    // CREATE ENQUIRY
    exports.createEnquiry = async (req, res) => {
        console.log(req);
        
    try {

        const {
        name,
        email,
        phone,
        qualification,
        country,
        course,
        budget,
        message,
        } = req.body;


        // Create enquiry
        const newEnquiry = new Enquiry({
        name,
        email,
        phone,
        qualification,
        country,
        course,
        budget,
        message,

        // Comes from JWT middleware
        submittedBy: req.userId,
        });


        // Save to MongoDB
        await newEnquiry.save();


        res.status(201).json({
        message: "Enquiry submitted successfully",
        enquiry: newEnquiry,
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
        message: "Failed to submit enquiry",
        });

    }
    };



    // GET ALL ENQUIRIES
    exports.getAllEnquiries = async (req, res) => {
    try {

        const enquiries = await Enquiry.find()
        .populate(
            "submittedBy",
            "name email"
        )
        .sort({
            createdAt: -1,
        });


        res.status(200).json({
        enquiries,
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
        message: "Failed to fetch enquiries",
        });

    }
    };



    // GET USER'S ENQUIRIES
    exports.getMyEnquiries = async (req, res) => {
    try {

        const enquiries = await Enquiry.find({
        submittedBy: req.userId,
        }).sort({
        createdAt: -1,
        });


        res.status(200).json({
        enquiries,
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
        message: "Failed to fetch enquiries",
        });

    }
    };
    // DELETE ENQUIRY - ADMIN ONLY
exports.deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return res.status(404).json({
        message: "Enquiry not found",
      });
    }

    await Enquiry.findByIdAndDelete(id);

    res.status(200).json({
      message: "Enquiry deleted successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to delete enquiry",
    });
  }
};