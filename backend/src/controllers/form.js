const Form = require("../models/form")

module.exports.createForm = async (req, res) => {
    try{    
        let parmes = req.body;
        if(!parmes){
            return res.status(400).json({ status: false, message: "Required Field Missing"})
        }

        let payload = {
            title: parmes.title,
            description: parmes.description,
            fields: parmes.fields
        }

        let form = await Form.create(payload)
        res.status(200).json({ status: true, data: form })
    }catch(err){
        res.status(409).json({ status: false, error: err.message})
    }
}


module.exports.getForms = async (req, res) => {
    try{    
        let form = await Form.find({})
        res.status(200).json({ status: true, data: form })
    }catch(err){
        res.status(409).json({ status: false, error: err.message})
    }
}

module.exports.getForm = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ status: false, message: "Form ID is required" });
    }

    const form = await Form.findById(id);
    if (!form) {
      return res.status(404).json({ status: false, message: "Form not found" });
    }

    res.status(200).json({ status: true, data: form });
  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};

// Update a form
module.exports.updateForm = async (req, res) => {
    try {
        const { id } = req.params;
        const payload = req.body;
        const form = await Form.findByIdAndUpdate(id, payload, { new: true });
        res.status(200).json({ status: true, data: form });
    } catch (err) {
        res.status(409).json({ status: false, error: err.message });
    }
};

// Delete a form
module.exports.deleteForm = async (req, res) => {
    try {
        const { id } = req.params;
        await Form.findByIdAndDelete(id);
        res.status(200).json({ status: true, message: "Form deleted successfully" });
    } catch (err) {
        res.status(409).json({ status: false, error: err.message });
    }
};
