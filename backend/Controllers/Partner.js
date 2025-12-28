const Partner = require("../Models/Partner");

exports.addPartner = async (req, res) => {
  try {
    const partner = new Partner(req.body);
    await partner.save();
    res.status(200).send({ msg: "Partner added successfully", partner });
  } catch (error) {
    console.error("Error adding partner:", error);
    res.status(500).send({ msg: "Error adding partner", error: error.message });
  }
};

exports.getPartners = async (req, res) => {
  try {
    const partners = await Partner.find().sort({ order: 1, dateAdded: -1 });
    res.status(200).send({ msg: "Partners found successfully", partners });
  } catch (error) {
    res.status(500).send({ msg: "Error getting partners", error: error.message });
  }
};

exports.getActivePartners = async (req, res) => {
  try {
    const partners = await Partner.find({ active: true }).sort({ order: 1, dateAdded: -1 });
    res.status(200).send({ msg: "Active partners found successfully", partners });
  } catch (error) {
    res.status(500).send({ msg: "Error getting active partners", error: error.message });
  }
};

exports.getPartnerById = async (req, res) => {
  try {
    const { _id } = req.params;
    const partner = await Partner.findOne({ _id });
    res.status(200).send({ msg: "Partner found successfully", partner });
  } catch (error) {
    res.status(500).send({ msg: "Error getting partner", error: error.message });
  }
};

exports.deletePartner = async (req, res) => {
  try {
    const { _id } = req.params;
    await Partner.deleteOne({ _id });
    const partners = await Partner.find().sort({ order: 1, dateAdded: -1 });
    res.status(200).send({ msg: "Partner deleted successfully", partners });
  } catch (error) {
    res.status(500).send({ msg: "Error deleting partner", error: error.message });
  }
};

exports.updatePartner = async (req, res) => {
  try {
    const { _id } = req.params;
    await Partner.updateOne({ _id }, { $set: req.body });
    const partners = await Partner.find().sort({ order: 1, dateAdded: -1 });
    res.status(200).send({ msg: "Partner updated successfully", partners });
  } catch (error) {
    res.status(500).send({ msg: "Error updating partner", error: error.message });
  }
};
