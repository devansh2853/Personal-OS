import { AppError } from "../../../errors/app.error.js";
import { CreateWorkoutSessionRequestDTO } from "./workout-session.dtos.js";
import { WorkoutSessionService } from "./workout-session.service.js";
import { Request, Response } from "express";

export class WorkoutSessionController {
  constructor(private readonly workoutSessionService: WorkoutSessionService) {}

  async createWorkoutSession(
    req: Request<{}, {}, CreateWorkoutSessionRequestDTO>,
    res: Response,
  ): Promise<void> {
    const userId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    await this.workoutSessionService.createWorkoutSession(userId, req.body);

    res.sendStatus(201);
  }
}
