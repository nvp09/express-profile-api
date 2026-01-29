import express from "express";

const app = express();
const PORT = 3000;

// mock data ตามโจทย์
const profile = {
  name: "john",
  age: 20,
};

// API: GET /profiles
app.get("/profiles", (req, res) => {
  res.status(200).json({
    data: profile,
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
