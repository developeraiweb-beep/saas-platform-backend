import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API running...");
});

// routes
app.use("/api/auth", authRoutes);

// server
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});