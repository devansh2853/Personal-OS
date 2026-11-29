import { Types } from "mongoose";
import { WorkoutSetType } from "./workout-session.model.js";

export interface CreateWorkoutSessionData {
  userId: Types.ObjectId;
  workoutTemplateId: Types.ObjectId | null;
  exercises: {
    exerciseId: Types.ObjectId;
    order: number;
    restTimer: number;
    workoutSets: {
      type: WorkoutSetType;
      weight?: number;
      reps: number;
    }[];
  }[];
}
