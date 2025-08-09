import XLSX from "xlsx";
import ExcelData from "../models/ExcelData.js";
import fs from "fs";

export const uploadExcelFile = async (req, res) => {
  try {
    const filePath = req.file.path;

    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const excelData = new ExcelData({
      originalFileName: req.file.originalname,
      parsedData: sheetData,
    });

    await excelData.save();

    // Remove file from uploads folder
    fs.unlinkSync(filePath);

    res.status(200).json({
      message: "File uploaded and data saved to MongoDB successfully.",
      data: excelData,
    });
  } catch (error) {
    console.error("Error uploading file", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
