const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Example API route
app.get("/api/ping", (req, res) => res.json({ message: "pong" }));

// TODO: Add your routes here, e.g.:
// const userRoutes = require("./routes/userRoutes");
// app.use("/api/users", userRoutes);

// Serve React frontend from client folder
app.use(express.static(path.join(__dirname, "client")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "index.html"));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));