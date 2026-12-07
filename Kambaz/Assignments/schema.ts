import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    description: String,
    course: String,
    points: Number,
    due: Date,
    availableFrom: Date,
    availableUntil: Date,
  },
  { collection: "assignments" },
);
export default schema;
