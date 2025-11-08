const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
    formId: { type: mongoose.Types.ObjectId, ref: "Form", required: true },
    answer: { type: Object, required: true },
}, {
    timestamps: true,
    collection: "submissions"
});

module.exports = mongoose.model("Submission", SubmissionSchema);
