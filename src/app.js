import express from "express";
import cors from "cors";
import contentRoutes from "./routes/content.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/content", contentRoutes);

app.use(errorHandler);

export default app;
