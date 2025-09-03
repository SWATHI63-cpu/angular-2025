import Itinerary from "../models/Itinerary.js";

// Get all itineraries
export const getItineraries = async (req, res) => {
  try {
    const itineraries = await Itinerary.find().populate("destination");
    res.json(itineraries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add itinerary
export const addItinerary = async (req, res) => {
  try {
    const { destination, day, activities, date } = req.body;
    const itinerary = new Itinerary({ destination, day, activities, date });
    await itinerary.save();
    res.status(201).json(itinerary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
