import mongoose, { model } from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/.+\@.+\..+/, "Invalid email format"],
  },

  password: {
    type: String,
    required: true,
    minlength: 4,
    select: false, // Do not returned password in queries
  },

  firstname: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 10,
  },

  lastname: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 10,
  },

  location: {
    type: String,
    default: "",
  },

  friends: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],

  joinedGroups: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
    },
  ],

  bio: {
    type: String,
    default: "",
    maxlength: 200,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  lastLogin: {
    type: Date,
    default: null,
  },
});

const User = model("User", userSchema);
export default User;
