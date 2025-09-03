import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema({
  name: String,
  city: String,
  country: String,
  attractions: [String],
  accommodations: [String],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.model("Destination", destinationSchema);
