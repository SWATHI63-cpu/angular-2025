// controllers/destinationController.js
const Destination = require("../models/Destination");

exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find({ user: req.user.id });
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination || destination.user.toString() !== req.user.id) {
      return res.status(404).json({ error: "Destination not found" });
    }
    res.json(destination);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateDestination = async (req, res) => {
  try {
    let destination = await Destination.findById(req.params.id);
    if (!destination || destination.user.toString() !== req.user.id) {
      return res.status(404).json({ error: "Destination not found" });
    }
    destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(destination);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination || destination.user.toString() !== req.user.id) {
      return res.status(404).json({ error: "Destination not found" });
    }
    await destination.deleteOne();
    res.json({ message: "Destination removed" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

