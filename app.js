const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const logger = require("./middleware/logger");

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());



app.use("/api/profiles", profileRoutes);


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});


app.use((err, req, res, next) => {
  console.error(err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON format" });
  }

  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});