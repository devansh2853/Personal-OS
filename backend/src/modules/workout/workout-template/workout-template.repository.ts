import { Types } from "mongoose";
import {
  WorkoutTemplateAttrs,
  WorkoutTemplateDocument,
  workoutTemplateModel,
} from "./workout-template.model.js";
import {
  CreateWorkoutTemplateData,
  WorkoutTemplateWithPopulatedExercises,
} from "./workout-template.types.js";
import {
  ExerciseAttrs,
  ExerciseDocument,
} from "../../exercise/exercise.model.js";

export class WorkoutTemplateRepository {
  async findById(
    userId: Types.ObjectId,
    id: Types.ObjectId,
  ): Promise<WorkoutTemplateWithPopulatedExercises | null> {
    const workoutTemplate = await workoutTemplateModel
      .findOne({
        _id: id,
        userId: userId,
      })
      .populate({
        path: "exercises.exerciseId",
      })
      .lean<WorkoutTemplateWithPopulatedExercises>();

    return workoutTemplate;
  }

  async create(
    workoutTemplateDetails: CreateWorkoutTemplateData,
  ): Promise<WorkoutTemplateDocument> {
    const workoutTemplate = await workoutTemplateModel.create(
      workoutTemplateDetails,
    );

    return workoutTemplate;
  }

  async deleteById(userId: Types.ObjectId, id: Types.ObjectId): Promise<void> {
    await workoutTemplateModel.findOneAndDelete({
      userId,
      _id: id,
    });
  }

  async findAll(userId: Types.ObjectId): Promise<WorkoutTemplateDocument[]> {
    return workoutTemplateModel.find({ userId });
  }
}
