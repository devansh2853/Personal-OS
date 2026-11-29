import express from "express";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./modules/user/user.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import authRoutes from "./modules/auth/auth.routes.js";
import cookieParser from "cookie-parser";
import exerciseRoutes from "./modules/exercise/exercise.routes.js";
import equipmentRoutes from "./modules/exercise/equipment/equipment.routes.js";
import muscleGroupRoutes from "./modules/exercise/muscle-group/muscle-group.routes.js";
import workoutTemplateRoutes from "./modules/workout/workout-template/workout-templates.routes.js";
import workoutSessionRoutes from "./modules/workout/workout-session/workout-session.routes.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use(errorMiddleware);

app.use("/user", userRoutes);
app.use("/auth", authRoutes);
app.use("/api/exercise", exerciseRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/muscle-groups", muscleGroupRoutes);
app.use("/api/workout-templates", workoutTemplateRoutes);
app.use("/api/workout-sessions", workoutSessionRoutes);
export default app;
