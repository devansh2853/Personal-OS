import { Types } from "mongoose";
import { CreateWorkoutSessionData } from "./workout-session.types.js";

interface ResolvedSessionExercise {
  exerciseId: Types.ObjectId;
  order: number;
  restTimer: number;
}

export const toWorkoutSessionAttrs = (
  userId: Types.ObjectId,
  workoutTemplateId: Types.ObjectId | null,
  exercises: ResolvedSessionExercise[],
): CreateWorkoutSessionData => {
  return {
    userId,
    workoutTemplateId,
    exercises: exercises.map((exercise) => ({
      exerciseId: exercise.exerciseId,
      order: exercise.order,
      restTimer: exercise.restTimer,
      workoutSets: [],
    })),
  };
};
