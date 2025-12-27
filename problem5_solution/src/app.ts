import express from "express";
import resourceRouter from "./routes/resource";

// create express app
const app = express();

// register middlewares and api routes
app.use(express.json());
app.use("/resource", resourceRouter);

export default app;
