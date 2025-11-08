const express = require("express");
const router = express.Router();
const { createForm, getForms, getForm, updateForm, deleteForm } = require("../controllers/form");

// Create a new form
router.post("/", createForm);

// Get all forms
router.get("/", getForms);

// Get a single form by ID
router.get("/:id", getForm);

// Update a form by ID
router.put("/:id", updateForm);

// Delete a form by ID
router.delete("/:id", deleteForm);

module.exports = router;
