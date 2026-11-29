import { Router } from "express";
import { WorkoutTemplateRepository } from "../workout-template/workout-template.repository.js";
import { ExerciseRepository } from "../../exercise/exercise.repository.js";
import { WorkoutSessionService } from "./workout-session.service.js";
import { WorkoutSessionRepository } from "./workout-session.repository.js";
import { WorkoutSessionController } from "./workout-session.controller.js";
import { verifyJWT } from "../../../middleware/auth.middleware.js";

const workoutSessionRoutes = Router();

const workoutTemplateRepository = new WorkoutTemplateRepository();
const exerciseRepository = new ExerciseRepository();
const workoutSessionRepository = new WorkoutSessionRepository();
const workoutSessionService = new WorkoutSessionService(
  workoutSessionRepository,
  workoutTemplateRepository,
  exerciseRepository,
);
const workoutSessionController = new WorkoutSessionController(
  workoutSessionService,
);

// workoutSessionRoutes.get(
//   "/",
//   verifyJWT,
//   workoutSessionController.get.bind(workoutSessionController),
// );

// workoutTemplateRoutes.get(
//   "/:workoutTemplateId",
//   verifyJWT,
//   workoutTemplateController.getWorkoutTemplate.bind(workoutTemplateController),
// );

workoutSessionRoutes.post(
  "/",
  verifyJWT,
  workoutSessionController.createWorkoutSession.bind(workoutSessionController),
);

export default workoutSessionRoutes;
