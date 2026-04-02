import { z } from "zod";
import { TaskStatus } from "@prisma/client";

export const CreateTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(255),
  description: z.string().trim().max(5000).optional(),
  status: z.nativeEnum(TaskStatus).optional(),
});

export const UpdateTaskSchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  description: z.string().trim().max(5000).nullable().optional(),
  status: z.nativeEnum(TaskStatus).optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided" }
);

export const GetTasksQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z.nativeEnum(TaskStatus).optional(),
  search: z.string().trim().max(255).optional(),
});

export const TaskIdParamSchema = z.object({
  id: z.string().min(1, "Task ID is required"),
});

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export type GetTasksQuery = z.infer<typeof GetTasksQuerySchema>;
