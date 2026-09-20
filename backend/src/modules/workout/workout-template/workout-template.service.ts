import { Types } from "mongoose";
import { AppError } from "../../../errors/app.error.js";
import { WorkoutTemplateRepository } from "./workout-template.repository.js";
import { WorkoutTemplateDocument } from "./workout-template.model.js";
import {
  CreateWorkoutTemplateRequestDTO,
  WorkoutTemplateListItemResponseDTO,
  WorkoutTemplateWithExercisesResponseDTO,
} from "./workout-template.dtos.js";
import {
  toWorkoutTemplateAttrs,
  toWorkoutTemplateListItemResponseDTO,
  toWorkoutTemplateResponseDTO,
} from "./workout-template.mapper.js";
import { WorkoutTemplateWithPopulatedExercises } from "./workout-template.types.js";

export class WorkoutTemplateService {
  constructor(
    private readonly workoutTemplateRepository: WorkoutTemplateRepository,
  ) {}

  public async getWorkoutTemplateById(
    userId: Types.ObjectId,
    workoutTemplateId: Types.ObjectId,
  ): Promise<WorkoutTemplateWithExercisesResponseDTO> {
    const workoutTemplate: WorkoutTemplateWithPopulatedExercises | null =
      await this.workoutTemplateRepository.findById(userId, workoutTemplateId);

    if (!workoutTemplate) {
      throw new AppError(404, "Workout Template Not Found");
    }

    return toWorkoutTemplateResponseDTO(workoutTemplate);
  }

  public async createWorkoutTemplate(
    userId: Types.ObjectId,
    workoutTemplateDetails: CreateWorkoutTemplateRequestDTO,
  ) {
    await this.workoutTemplateRepository.create(
      toWorkoutTemplateAttrs(userId, workoutTemplateDetails),
    );
  }

  public async deleteWorkoutTemplateById(
    userId: Types.ObjectId,
    workoutTemplateId: Types.ObjectId,
  ): Promise<void> {
    await this.workoutTemplateRepository.deleteById(userId, workoutTemplateId);
  }

  public async getWorkoutTemplatesByUserId(
    userId: Types.ObjectId,
  ): Promise<WorkoutTemplateListItemResponseDTO[]> {
    const workoutTemplates =
      await this.workoutTemplateRepository.findAll(userId);

    return workoutTemplates.map((workoutTemplate) =>
      toWorkoutTemplateListItemResponseDTO(workoutTemplate),
    );
  }
}
