import mongoose from "mongoose";

const ExcelDataSchema = new mongoose.Schema({
  originalFileName: String,
  parsedData: [
    {
      type: Object, // Each row of Excel will be a JS object
    },
  ],
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("ExcelData", ExcelDataSchema);
