import { HydratedDocument, InferSchemaType, model, Schema } from "mongoose";

const templateExerciseSchema = new Schema({
  exerciseId: {
    type: Schema.Types.ObjectId,
    ref: "exercise",
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  targetSets: {
    type: Number,
    required: true,
  },
  targetReps: {
    type: String,
    required: true,
  },
  restTimer: {
    type: Number,
    required: true,
  },
});

const workoutTemplateSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    exercises: {
      type: [templateExerciseSchema],
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const workoutTemplateModel = model(
  "workout-template",
  workoutTemplateSchema,
);

export type TemplateExercise = InferSchemaType<typeof templateExerciseSchema>;

export type WorkoutTemplateAttrs = InferSchemaType<
  typeof workoutTemplateSchema
>;

export type WorkoutTemplateDocument = HydratedDocument<WorkoutTemplateAttrs>;
