const mongoose = require("mongoose");
const schema = mongoose.Schema;
const categorySchema = new schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
  },
  { timestamps: true },
);

const categoryModel = mongoose.model("Category", categorySchema);
module.exports = categoryModel
