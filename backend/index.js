const express = require("express");
const cors = require("cors");
const bodyparser = require("body-parser");
const { connect } = require("./db");
const router = require("./Routes/index");

const app = express();
const port = 5000;

// ✅ Middlewares
app.use(cors());
app.use(express.json());
app.use(bodyparser.json({ limit: "50mb" }));
app.use(bodyparser.urlencoded({ extended: true, limit: "50mb" }));

// ✅ Optional CORS headers (cleaner)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Hello, this is Internshala backend ✅");
});

// ✅ API Routes
app.use("/api", router);

// ✅ Connect to database
connect();

// ✅ Start Server
app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});





