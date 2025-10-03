import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
      required: true,
    },
    // Student-only profile fields (extend later as needed)
    profile: {
      rollNumber: { type: String, trim: true },
      department: { type: String, trim: true },
      semester: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ role: 1, "profile.department": 1 });

userSchema.methods.toSafeObject = function () {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    role: this.role,
    profile: this.profile,
  };
};

export const User = mongoose.model("User", userSchema);
