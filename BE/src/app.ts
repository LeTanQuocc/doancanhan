import express from "express";
import scoreRoutes from "./routes/score.route"; // nhớ thêm .js nếu dùng module type
import dotenv from "dotenv";
import cors from "cors"; // <--- thêm dòng này
import errorHandler from "./middlewares/error.middleware";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/", scoreRoutes);
app.use(errorHandler);
export default app;
