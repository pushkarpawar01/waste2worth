import mongoose from "mongoose";

const foodRequestSchema = new mongoose.Schema({
  ngoName: {
    type: String,
    required: true,
  },
  ngoEmail: {
    type: String,
    required: true,
  },
  ngoContact: {
    type: String,
    required: true,
  },
  numPeople: {
    type: Number,
    required: true,
    min: 1,
  },
  status: {
    type: String,
    default: "Pending",
    enum: ["Pending", "Fulfilled"],
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const FoodRequest = mongoose.model("FoodRequest", foodRequestSchema);

export default FoodRequest;
