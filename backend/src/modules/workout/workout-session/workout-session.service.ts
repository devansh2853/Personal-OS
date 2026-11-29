import { Types } from "mongoose";
import {
  CreateSessionExerciseRequestDTO,
  CreateWorkoutSessionRequestDTO,
} from "./workout-session.dtos.js";
import { toWorkoutSessionAttrs } from "./workout-session.mapper.js";
import { WorkoutSessionRepository } from "./workout-session.repository.js";
import { WorkoutTemplateRepository } from "../workout-template/workout-template.repository.js";
import { ExerciseRepository } from "../../exercise/exercise.repository.js";
import { AppError } from "../../../errors/app.error.js";

export class WorkoutSessionService {
  constructor(
    private readonly workoutSessionRepository: WorkoutSessionRepository,
    private readonly workoutTemplateRepository: WorkoutTemplateRepository,
    private readonly exerciseRepository: ExerciseRepository,
  ) {}

  async createWorkoutSession(
    userId: Types.ObjectId,
    request: CreateWorkoutSessionRequestDTO,
  ) {
    let workoutTemplateId: Types.ObjectId | null = null;
    let exercises: {
      exerciseId: Types.ObjectId;
      order: number;
      restTimer: number;
    }[];

    if (request.workoutTemplateId) {
      if (!Types.ObjectId.isValid(request.workoutTemplateId)) {
        throw new AppError(400, "Invalid Workout Template ID");
      }
      workoutTemplateId = new Types.ObjectId(request.workoutTemplateId);

      const template =
        await this.workoutTemplateRepository.findByIdForSessionCreation(
          userId,
          workoutTemplateId,
        );

      if (!template) {
        throw new AppError(404, "Workout Template Not Found");
      }

      exercises = template.exercises.map((exercise) => ({
        exerciseId: exercise.exerciseId,
        order: exercise.order,
        restTimer: exercise.restTimer,
      }));
    } else {
      if (request.exercises === undefined) {
        throw new AppError(400, "Exercises are required for a manual session");
      }
      exercises = await this.resolveManualExercises(request.exercises);
    }

    const sessionData = toWorkoutSessionAttrs(
      userId,
      workoutTemplateId,
      exercises,
    );

    return this.workoutSessionRepository.create(sessionData);
  }

  private async resolveManualExercises(
    exercises: CreateSessionExerciseRequestDTO[],
  ) {
    const exerciseIds = exercises.map((exercise) => {
      if (!Types.ObjectId.isValid(exercise.exerciseId)) {
        throw new AppError(400, "Invalid Exercise ID");
      }

      return new Types.ObjectId(exercise.exerciseId);
    });

    const foundExercises = await this.exerciseRepository.findByIds(exerciseIds);

    const foundIds = new Set(
      foundExercises.map((exercise) => exercise._id.toString()),
    );

    for (const exerciseId of exerciseIds) {
      if (!foundIds.has(exerciseId.toString())) {
        throw new AppError(400, "Invalid Exercise ID");
      }
    }

    return exercises.map((exercise, index) => ({
      exerciseId: exerciseIds[index],
      order: exercise.order,
      restTimer: exercise.restTimer,
    }));
  }
}
