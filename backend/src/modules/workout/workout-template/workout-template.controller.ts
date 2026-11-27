import { Request, Response } from "express";
import { Types } from "mongoose";
import { AppError } from "../../../errors/app.error.js";
import { WorkoutTemplateService } from "./workout-template.service.js";
import {
  CreateWorkoutTemplateRequestDTO,
  UpdateWorkoutTemplateRequestDTO,
  WorkoutTemplateListItemResponseDTO,
  WorkoutTemplateWithExercisesResponseDTO,
} from "./workout-template.dtos.js";

export class WorkoutTemplateController {
  constructor(
    private readonly workoutTemplateService: WorkoutTemplateService,
  ) {}

  async getWorkoutTemplate(
    req: Request<{ workoutTemplateId: string }>,
    res: Response,
  ): Promise<void> {
    const { workoutTemplateId } = req.params;
    const userId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    if (!Types.ObjectId.isValid(workoutTemplateId)) {
      console.log(workoutTemplateId);
      throw new AppError(400, "Invalid Workout Template Id");
    }

    const workoutTemplate: WorkoutTemplateWithExercisesResponseDTO =
      await this.workoutTemplateService.getWorkoutTemplateById(
        userId,
        new Types.ObjectId(workoutTemplateId),
      );

    res.status(200).json(workoutTemplate);
  }

  async createWorkoutTemplate(
    req: Request<{}, {}, CreateWorkoutTemplateRequestDTO>,
    res: Response,
  ): Promise<void> {
    const userId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    await this.workoutTemplateService.createWorkoutTemplate(userId, req.body);

    res.sendStatus(201);
  }

  async deleteWorkoutTemplate(
    req: Request<{ workoutTemplateId: string }>,
    res: Response,
  ): Promise<void> {
    const { workoutTemplateId } = req.params;
    const userId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    if (!Types.ObjectId.isValid(workoutTemplateId)) {
      console.log(workoutTemplateId);
      throw new AppError(400, "Invalid Workout Template Id");
    }

    await this.workoutTemplateService.deleteWorkoutTemplateById(
      userId,
      new Types.ObjectId(workoutTemplateId),
    );

    res.sendStatus(204);
  }

  async getWorkoutTemplates(req: Request, res: Response): Promise<void> {
    const userId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    const workoutTemplates: WorkoutTemplateListItemResponseDTO[] =
      await this.workoutTemplateService.getWorkoutTemplatesByUserId(userId);

    res.status(200).json(workoutTemplates);
  }

  async updateWorkoutTemplate(
    req: Request<
      { workoutTemplateId: string },
      {},
      UpdateWorkoutTemplateRequestDTO
    >,
    res: Response,
  ): Promise<void> {
    const { workoutTemplateId } = req.params;
    const userId: Types.ObjectId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    if (!Types.ObjectId.isValid(workoutTemplateId)) {
      console.log(workoutTemplateId);
      throw new AppError(400, "Invalid Workout Template Id");
    }

    const updatedWorkoutTemplate =
      await this.workoutTemplateService.updateWorkoutTemplate(
        userId,
        new Types.ObjectId(workoutTemplateId),
        req.body,
      );

    res.status(200).json(updatedWorkoutTemplate);
  }
}
