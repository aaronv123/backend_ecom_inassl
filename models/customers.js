import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

customerSchema.index({ email: 1 }, { unique: true });

export default mongoose.model("Customer", customerSchema);
