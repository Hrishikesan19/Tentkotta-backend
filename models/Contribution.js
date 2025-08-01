import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  username: String,
  contributionText: String,
  date: { type: Date, default: Date.now },
  points: { type: Number, default: 2 }
});

export default mongoose.model("Contribution", schema, "contribute");
