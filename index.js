const express = require("express");
const xlsx = require("xlsx");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/api/inventory", (req, res) => {
  const wb = xlsx.readFile("aisInventory.xlsx");
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const json = xlsx.utils.sheet_to_json(sheet);
  res.json(json);
});

app.listen(3001, () => console.log("Backend running"));