const express = require("express");
const { getSubmission, getSubmissions, createSubmission } = require("../controllers/submission");
const router = express.Router();


router.post("/:id/submit",          createSubmission);
router.get("/:id/submissions",      getSubmissions);
router.get("/submission/:id",       getSubmission);

module.exports = router;
