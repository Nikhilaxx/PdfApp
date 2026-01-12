import express from "express";
import cors from "cors";
import { exec } from "child_process";
import path from "path";
import fs from "fs";
import os from "os";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const FILES_DIR = path.resolve("./files");
const OUTPUT_DIR = path.resolve("./output");

if (!fs.existsSync(FILES_DIR)) fs.mkdirSync(FILES_DIR);
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR);

/* health */
app.get("/", (req, res) => {
  res.send("Backend running");
});

/* convert Excel -> PDF */
app.get("/convert", (req, res) => {
  const excelPath = path.join(FILES_DIR, "test.xlsx");

  if (!fs.existsSync(excelPath)) {
    return res.status(404).json({ error: "Excel file not found" });
  }

  exec(
    `soffice --headless --convert-to pdf "${excelPath}" --outdir "${OUTPUT_DIR}"`,
    (err) => {
      if (err) {
        console.error("LibreOffice error:", err);
        return res.status(500).json({ error: "Conversion failed" });
      }

      res.json({
        success: true,
        pdfUrl: `http://${getLocalIP()}:${PORT}/output/test.pdf`,
      });
    }
  );
});

/* serve pdf */
app.use("/output", express.static(OUTPUT_DIR));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on http://0.0.0.0:${PORT}`);
});

function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}
