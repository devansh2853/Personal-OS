import { HydratedDocument, Types } from "mongoose";
import {
  ExerciseAttrs,
  ExerciseDocument,
} from "../../exercise/exercise.model.js";
import {
  TemplateExercise,
  WorkoutTemplateAttrs,
  WorkoutTemplateDocument,
} from "./workout-template.model.js";

export interface CreateWorkoutTemplateData {
  userId: Types.ObjectId;
  name: string;
  exercises: {
    exerciseId: Types.ObjectId;
    order: number;
    targetSets: number;
    targetReps: string;
    restTimer: number;
  }[];
}

export type PopulatedExercise = ExerciseAttrs & {
  _id: Types.ObjectId;
};

export type PopulatedTemplateExercise = {
  _id: Types.ObjectId;
  exerciseId: PopulatedExercise;
  order: number;
  targetSets: number;
  targetReps: string;
  restTimer: number;
};

export type WorkoutTemplateWithPopulatedExercises = {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  name: string;
  exercises: PopulatedTemplateExercise[];
  createdAt: Date;
  updatedAt: Date;
};

export type UpdateWorkoutTemplateData = {
  name?: string;
  exercises?: {
    exerciseId: Types.ObjectId;
    order: number;
    targetSets: number;
    targetReps: string;
    restTimer: number;
  }[];
};
