import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // Vite frontend port

let headerState = { title: "", imageUrl: "" };

// GET header
app.get("/api/components/header", (req, res) => {
  res.json(headerState);
});

// SAVE header
app.post("/api/components/header", (req, res) => {
  const { title, imageUrl } = req.body || {};
  headerState = { title: title || "", imageUrl: imageUrl || "" };
  res.json({ message: "Header saved", ...headerState });
});

app.listen(5000, () => console.log("API running on port 5000"));
