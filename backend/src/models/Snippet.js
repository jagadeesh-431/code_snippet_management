const mongoose = require("mongoose");

const snippetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    code: {
      type: String,
      required: true
    },
    language: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) => tags.map((tag) => tag.trim().toLowerCase())
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    favoritedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  {
    timestamps: true
  }
);

snippetSchema.index(
  { title: "text", tags: "text" },
  {
    default_language: "none",
    language_override: "textLanguage"
  }
);
snippetSchema.index({ category: 1, createdBy: 1 });
snippetSchema.index({ createdBy: 1, createdAt: -1 });

module.exports = mongoose.model("Snippet", snippetSchema);
