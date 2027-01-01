
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("."));

const BASE_URL = "https://api.meledata.ng/api/v1/developer";

// Supabase public configuration
app.get("/config", (req, res) => {
  res.json({
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY
  });
});

app.get("/status", (req, res) => {
  res.json({
    status: "success",
    message: "Sharehu Smart Data server is running"
  });
});

app.get("/data/plans", async (req, res) => {
  try {
    const response = await fetch(`${BASE_URL}/data/plans`, {
      headers: {
        Authorization: `Bearer ${process.env.MELE_DATA_API_KEY}`,
        "Content-Type": "application/json"
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Unable to load data plans"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Sharehu Smart Data running on port ${PORT}`);
});
