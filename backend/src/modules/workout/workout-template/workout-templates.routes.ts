import { Router } from "express";
import { WorkoutTemplateRepository } from "./workout-template.repository.js";
import { WorkoutTemplateService } from "./workout-template.service.js";
import { WorkoutTemplateController } from "./workout-template.controller.js";
import { verifyJWT } from "../../../middleware/auth.middleware.js";

const workoutTemplateRoutes = Router();

const workoutTemplateRepository = new WorkoutTemplateRepository();
const workoutTemplateService = new WorkoutTemplateService(
  workoutTemplateRepository,
);
const workoutTemplateController = new WorkoutTemplateController(
  workoutTemplateService,
);

workoutTemplateRoutes.get(
  "/",
  verifyJWT,
  workoutTemplateController.getWorkoutTemplates.bind(workoutTemplateController),
);

workoutTemplateRoutes.get(
  "/:workoutTemplateId",
  verifyJWT,
  workoutTemplateController.getWorkoutTemplate.bind(workoutTemplateController),
);

workoutTemplateRoutes.post(
  "/",
  verifyJWT,
  workoutTemplateController.createWorkoutTemplate.bind(
    workoutTemplateController,
  ),
);

workoutTemplateRoutes.delete(
  "/:workoutTemplateId",
  verifyJWT,
  workoutTemplateController.deleteWorkoutTemplate.bind(
    workoutTemplateController,
  ),
);

export default workoutTemplateRoutes;
