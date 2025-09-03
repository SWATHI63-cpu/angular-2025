import express from "express";
import Itinerary from "../models/Itinerary.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all itineraries of logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const itineraries = await Itinerary.find({ user: req.user._id })
      .populate("destination");
    res.json(itineraries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST add itinerary
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { destination, day, activities, date } = req.body;
    const itinerary = new Itinerary({
      destination,
      day,
      activities,
      date,
      user: req.user._id,   // 👈 assign logged-in user
    });
    await itinerary.save();
    res.status(201).json(itinerary);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
