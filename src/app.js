import express from "express";
import cors from "cors";
import contentRoutes from "./routes/content.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

app.use("/api/content", contentRoutes);
app.use("/uploads", express.static("uploads"));


app.use(errorHandler);

export default app;
