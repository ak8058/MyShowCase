import mongoose from "mongoose";

const visitorSchema = new mongoose.Schema({
  count: {
    type: Number,
    default: 1014,
  },
});

export const Visitor = mongoose.model("Visitor", visitorSchema);
