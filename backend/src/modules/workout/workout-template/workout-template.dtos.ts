import {
  ExerciseCategory,
  ExerciseLevel,
  WeightType,
} from "../../exercise/exercise.enums.js";

//Create API DTOs
export interface CreateWorkoutTemplateRequestDTO {
  name: string;
  exercises: {
    exerciseId: string;
    order: number;
    targetSets: number;
    targetReps: string;
    restTimer: number;
  }[];
}

//Get By ID API DTOs
export interface WorkoutExerciseResponseDTO {
  id: string;
  name: string;
  imageUrls: string[];
  level: ExerciseLevel;
  category: ExerciseCategory;
  weightType: WeightType;
  instructions: string[];
}

export interface WorkoutTemplateExerciseResponseDTO {
  id: string;
  exercise: WorkoutExerciseResponseDTO;
  order: number;
  targetSets: number;
  targetReps: string;
  restTimer: number;
}

export interface WorkoutTemplateWithExercisesResponseDTO {
  id: string;
  name: string;
  exercises: WorkoutTemplateExerciseResponseDTO[];
  createdAt: Date;
  updatedAt: Date;
}

//Get All By userID DTOs
export interface WorkoutTemplateListItemResponseDTO {
  id: string;
  name: string;
  exerciseCount: number;
  createdAt: Date;
  updatedAt: Date;
}

//Update
export interface UpdateWorkoutTemplateRequestDTO {
  name?: string;
  exercises?: {
    exerciseId: string;
    order: number;
    targetSets: number;
    targetReps: string;
    restTimer: number;
  }[];
}
