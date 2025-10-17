import mongoose, { Schema, model } from "mongoose";

const groupSchema = new Schema({
  subject: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    required: true,
  },

  createBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  members: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],

  groupType: {
    type: String,
    enum: ["public", "private"],
    default: "public",
  },

  groupAvatar: {
    type: String,
    default: "", // Optional group Image
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Group = model("Group", groupSchema);
export default Group;
