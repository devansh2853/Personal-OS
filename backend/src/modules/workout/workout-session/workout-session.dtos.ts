export type CreateWorkoutSessionRequestDTO =
  | {
      workoutTemplateId: string;
      exercises?: never;
    }
  | {
      workoutTemplateId?: never;
      exercises: CreateSessionExerciseRequestDTO[];
    };

export interface CreateSessionExerciseRequestDTO {
  exerciseId: string;
  order: number;
  restTimer: number;
}
