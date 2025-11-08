const Submission = require("../models/submission");

module.exports.createSubmission = async (req, res) => {
  try {
    const { id: formId } = req.params;
    const { answer } = req.body;     
    if (!formId || !answer) {
      return res.status(400).json({ status: false, message: "Form ID and answer are required" });
    }

    const payload = {
      formId,
      answer,
    };

    const submission = await Submission.create(payload);
    res.status(200).json({ status: true, data: submission });
  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};

module.exports.getSubmissions = async (req, res) => {
  try {
    const { id: formId } = req.params;
    if (!formId) {
      return res.status(400).json({ status: false, message: "Form ID is required" });
    }

    const submissions = await Submission.find({ formId }).sort({ createdAt: -1 });
    res.status(200).json({ status: true, data: submissions });
  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};

module.exports.getSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ status: false, message: "Submission ID is required" });
    }

    const submission = await Submission.findById(id);
    if (!submission) {
      return res.status(404).json({ status: false, message: "Submission not found" });
    }

    res.status(200).json({ status: true, data: submission });
  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};
