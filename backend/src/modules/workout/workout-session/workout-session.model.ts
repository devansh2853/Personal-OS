import { HydratedDocument, InferSchemaType, model, Schema } from "mongoose";

export enum WorkoutSessionStatus {
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum WorkoutSetType {
  BODYWEIGHT = "BODYWEIGHT",
  EXTERNAL_WEIGHT = "EXTERNAL_WEIGHT",
  ASSISTED = "ASSISTED",
}

const workoutSetSchema = new Schema({
  type: {
    type: String,
    enum: Object.values(WorkoutSessionStatus),
    required: true,
  },
  weight: {
    type: Number,
    min: 0,
  },
  reps: {
    type: Number,
    required: true,
    min: 0,
  },
});

const sessionExerciseSchema = new Schema({
  exerciseId: {
    type: Schema.Types.ObjectId,
    ref: "exercise",
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  restTimer: {
    type: Number,
    min: 0,
  },
  workoutSets: {
    type: [workoutSetSchema],
    required: true,
    default: [],
  },
});

const workoutSessionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    workoutTemplateId: {
      type: Schema.Types.ObjectId,
      ref: "workout-template",
      default: null,
    },

    status: {
      type: String,
      enum: Object.values(WorkoutSessionStatus),
      required: true,
      default: WorkoutSessionStatus.IN_PROGRESS,
    },

    startedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    completedAt: {
      type: Date,
    },

    exercises: {
      type: [sessionExerciseSchema],
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const workoutSessionModel = model(
  "workout-session",
  workoutSessionSchema,
);

export type WorkoutSet = InferSchemaType<typeof workoutSetSchema>;

export type SessionExercise = InferSchemaType<typeof sessionExerciseSchema>;

export type WorkoutSessionAttrs = InferSchemaType<typeof workoutSessionSchema>;

export type WorkoutSessionDocument = HydratedDocument<WorkoutSessionAttrs>;
