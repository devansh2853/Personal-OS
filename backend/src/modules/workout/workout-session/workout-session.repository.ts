import {
  WorkoutSessionDocument,
  workoutSessionModel,
} from "./workout-session.model.js";
import { CreateWorkoutSessionData } from "./workout-session.types.js";

export class WorkoutSessionRepository {
  async create(
    workoutSessionDetails: CreateWorkoutSessionData,
  ): Promise<WorkoutSessionDocument> {
    const workoutSession = await workoutSessionModel.create(
      workoutSessionDetails,
    );
    return workoutSession;
  }
}
