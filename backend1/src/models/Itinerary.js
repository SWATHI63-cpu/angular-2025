import mongoose from "mongoose";

const itinerarySchema = new mongoose.Schema({
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Destination",
    required: true,
  },
  day: { type: Number, required: true },
  activities: [{ type: String }],
  date: { type: Date },
  user: {   // 👈 link itinerary to user
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Itinerary", itinerarySchema);
