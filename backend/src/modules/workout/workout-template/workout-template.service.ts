import { Types } from "mongoose";
import { AppError } from "../../../errors/app.error.js";
import { WorkoutTemplateRepository } from "./workout-template.repository.js";
import {
  CreateWorkoutTemplateRequestDTO,
  UpdateWorkoutTemplateRequestDTO,
  WorkoutTemplateListItemResponseDTO,
  WorkoutTemplateWithExercisesResponseDTO,
} from "./workout-template.dtos.js";
import {
  toUpdateWorkoutTemplateData,
  toWorkoutTemplateAttrs,
  toWorkoutTemplateListItemResponseDTO,
  toWorkoutTemplateResponseDTO,
} from "./workout-template.mapper.js";
import { WorkoutTemplateWithPopulatedExercises } from "./workout-template.types.js";
import { ExerciseRepository } from "../../exercise/exercise.repository.js";

export class WorkoutTemplateService {
  constructor(
    private readonly workoutTemplateRepository: WorkoutTemplateRepository,
    private readonly exerciseRepository: ExerciseRepository,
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
    if (workoutTemplateDetails.exercises) {
      await this.validateExercises(
        workoutTemplateDetails.exercises.map((exercise) => exercise.exerciseId),
      );
    }

    await this.workoutTemplateRepository.create(
      toWorkoutTemplateAttrs(userId, workoutTemplateDetails),
    );
  }

  public async deleteWorkoutTemplateById(
    userId: Types.ObjectId,
    workoutTemplateId: Types.ObjectId,
  ): Promise<void> {
    const deletedWorkoutTemplate =
      await this.workoutTemplateRepository.deleteById(
        userId,
        workoutTemplateId,
      );
    if (!deletedWorkoutTemplate) {
      throw new AppError(404, "Workout Template Not Found");
    }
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

  public async updateWorkoutTemplate(
    userId: Types.ObjectId,
    workoutTemplateId: Types.ObjectId,
    workoutTemplateDetails: UpdateWorkoutTemplateRequestDTO,
  ) {
    if (workoutTemplateDetails.exercises) {
      await this.validateExercises(
        workoutTemplateDetails.exercises.map((exercise) => exercise.exerciseId),
      );
    }

    const updateData = toUpdateWorkoutTemplateData(workoutTemplateDetails);

    const workoutTemplate = await this.workoutTemplateRepository.updateById(
      userId,
      workoutTemplateId,
      updateData,
    );

    if (!workoutTemplate) {
      throw new AppError(404, "Workout Template Not Found");
    }

    // return toWorkoutTemplateResponseDTO(workoutTemplate);
  }

  private async validateExercises(
    exerciseIds: string[],
  ): Promise<Types.ObjectId[]> {
    const objectIds: Types.ObjectId[] = exerciseIds.map((exerciseId) => {
      if (!Types.ObjectId.isValid(exerciseId)) {
        throw new AppError(400, "Invalid Exercise Id");
      }
      return new Types.ObjectId(exerciseId);
    });
    const exercises = await this.exerciseRepository.findByIds(objectIds);
    const existingExerciseIds = new Set(
      exercises.map((exercise) => exercise._id.toString()),
    );
    const hasMissingExercise = objectIds.some(
      (exerciseId) => !existingExerciseIds.has(exerciseId.toString()),
    );
    if (hasMissingExercise) {
      throw new AppError(400, "One or more exercises do not exist");
    }
    return objectIds;
  }
}
