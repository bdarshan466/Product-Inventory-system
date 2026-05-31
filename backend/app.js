import express from "express";
import connectDB from "./src/db/conn.js";
import morgan from "morgan";
import cors from "cors";
import routes from "./src/routes/index.js";
const PORT = process.env.PORT || 3000;

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));


// Routes
app.use("/api/v1/", routes);

// initial route
app.route('/api/v1/').get((req, res) => {
  res.send("API is running....");
});

app.use((req, res, next) => {
  next(res.status(400).json({ message: "API endpoint not found" }));
});

app.listen(PORT, () => console.log(`server listening on port number ${PORT}`));

export default app;
