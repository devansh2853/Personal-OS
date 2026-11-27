import { Types } from "mongoose";
import {
  CreateWorkoutTemplateRequestDTO,
  UpdateWorkoutTemplateRequestDTO,
  WorkoutTemplateListItemResponseDTO,
  WorkoutTemplateWithExercisesResponseDTO,
} from "./workout-template.dtos.js";
import {
  CreateWorkoutTemplateData,
  UpdateWorkoutTemplateData,
  WorkoutTemplateWithPopulatedExercises,
} from "./workout-template.types.js";
import { WorkoutTemplateDocument } from "./workout-template.model.js";

export const toWorkoutTemplateAttrs = (
  userId: Types.ObjectId,
  workoutTemplateDetails: CreateWorkoutTemplateRequestDTO,
): CreateWorkoutTemplateData => {
  return {
    userId,
    name: workoutTemplateDetails.name,
    exercises: workoutTemplateDetails.exercises.map((exercise) => ({
      exerciseId: new Types.ObjectId(exercise.exerciseId),
      order: exercise.order,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      restTimer: exercise.restTimer,
    })),
  };
};

export const toWorkoutTemplateResponseDTO = (
  workoutTemplate: WorkoutTemplateWithPopulatedExercises,
): WorkoutTemplateWithExercisesResponseDTO => {
  return {
    id: workoutTemplate._id.toString(),

    name: workoutTemplate.name,

    exercises: workoutTemplate.exercises.map((exercise) => ({
      id: exercise._id.toString(),

      exercise: {
        id: exercise.exerciseId._id.toString(),
        name: exercise.exerciseId.name,
        imageUrls: exercise.exerciseId.imageUrls,
        level: exercise.exerciseId.level,
        category: exercise.exerciseId.category,
        weightType: exercise.exerciseId.weightType,
        instructions: exercise.exerciseId.instructions,
      },

      order: exercise.order,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      restTimer: exercise.restTimer,
    })),

    createdAt: workoutTemplate.createdAt,
    updatedAt: workoutTemplate.updatedAt,
  };
};

export const toWorkoutTemplateListItemResponseDTO = (
  workoutTemplate: WorkoutTemplateDocument,
): WorkoutTemplateListItemResponseDTO => ({
  id: workoutTemplate._id.toString(),
  name: workoutTemplate.name,
  exerciseCount: workoutTemplate.exercises.length,
  createdAt: workoutTemplate.createdAt,
  updatedAt: workoutTemplate.updatedAt,
});

export const toUpdateWorkoutTemplateData = (
  workoutTemplateDetails: UpdateWorkoutTemplateRequestDTO,
): UpdateWorkoutTemplateData => {
  const updateData: UpdateWorkoutTemplateData = {};

  if (workoutTemplateDetails.name !== undefined) {
    updateData.name = workoutTemplateDetails.name;
  }

  if (workoutTemplateDetails.exercises !== undefined) {
    updateData.exercises = workoutTemplateDetails.exercises.map((exercise) => ({
      exerciseId: new Types.ObjectId(exercise.exerciseId),
      order: exercise.order,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      restTimer: exercise.restTimer,
    }));
  }

  return updateData;
};
