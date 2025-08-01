import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const schema = new mongoose.Schema({
  name: String,
  department: String,
  username: { type: String, unique: true },
  password: String,
  year: Number,
  email: { type: String, unique: true },
  interestedDomains: [String],
  emailVerified: { type: Boolean, default: false },
  verificationCode: String,
  verificationCodeExpires: Date
});

schema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

schema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("Credentials", schema, "Credentials");
