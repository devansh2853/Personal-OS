import { Types } from "mongoose";
import {
  WorkoutTemplateDocument,
  workoutTemplateModel,
} from "./workout-template.model.js";
import {
  CreateWorkoutTemplateData,
  UpdateWorkoutTemplateData,
  WorkoutTemplateWithPopulatedExercises,
} from "./workout-template.types.js";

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

  async deleteById(
    userId: Types.ObjectId,
    id: Types.ObjectId,
  ): Promise<WorkoutTemplateDocument | null> {
    return workoutTemplateModel.findOneAndDelete({
      userId,
      _id: id,
    });
  }

  async findAll(userId: Types.ObjectId): Promise<WorkoutTemplateDocument[]> {
    return workoutTemplateModel.find({ userId });
  }

  async updateById(
    userId: Types.ObjectId,
    id: Types.ObjectId,
    updateData: UpdateWorkoutTemplateData,
  ): Promise<WorkoutTemplateDocument | null> {
    return workoutTemplateModel.findOneAndUpdate(
      {
        userId,
        _id: id,
      },
      { $set: updateData },
      { new: true, runValidators: true },
    );
  }

  async findByIdForSessionCreation(
    userId: Types.ObjectId,
    id: Types.ObjectId,
  ): Promise<WorkoutTemplateDocument | null> {
    return workoutTemplateModel.findOne({
      _id: id,
      userId,
    });
  }
}
