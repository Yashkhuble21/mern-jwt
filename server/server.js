import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import auth from './routes/auth.js' 
import protect from "./middleware/authMiddleware.js";

dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then((e) => console.log("Database is connected"))
  .catch((e) => console.log(e.message));

app.use('/api/auth',auth)

app.get("/",protect, (req, res) => res.send("Hello World!"));
try {
  app.listen(process.env.PORT, () =>
    console.log(`Server is running on http://localhost:${PORT}`),
  );
} catch (error) {
  console.log(error);
}
