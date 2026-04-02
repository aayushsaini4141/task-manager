import { TaskStatus } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import { CreateTaskInput, UpdateTaskInput, GetTasksQuery } from "./tasks.schema";

// fetch a task and make sure it belongs to the requesting user
async function getOwnedTask(userId: string, taskId: string) {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task || task.userId !== userId) {
    throw new AppError(404, "Task not found");
  }
  return task;
}

export async function getTasks(userId: string, query: GetTasksQuery) {
  const { page, limit, status, search } = query;
  const skip = (page - 1) * limit;

  const where = {
    userId,
    ...(status ? { status } : {}),
    ...(search ? { title: { contains: search } } : {}),
  };

  const [tasks, total] = await prisma.$transaction([
    prisma.task.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.task.count({ where }),
  ]);

  return {
    data: tasks,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getTask(userId: string, taskId: string) {
  return getOwnedTask(userId, taskId);
}

export async function createTask(userId: string, input: CreateTaskInput) {
  return prisma.task.create({
    data: {
      title: input.title,
      description: input.description,
      status: input.status ?? TaskStatus.PENDING,
      userId,
    },
  });
}

export async function updateTask(userId: string, taskId: string, input: UpdateTaskInput) {
  await getOwnedTask(userId, taskId);

  return prisma.task.update({
    where: { id: taskId },
    data: {
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.status !== undefined && { status: input.status }),
    },
  });
}

export async function deleteTask(userId: string, taskId: string) {
  await getOwnedTask(userId, taskId);
  await prisma.task.delete({ where: { id: taskId } });
}

export async function toggleTask(userId: string, taskId: string) {
  const task = await getOwnedTask(userId, taskId);

  const next: Record<TaskStatus, TaskStatus> = {
    PENDING: TaskStatus.IN_PROGRESS,
    IN_PROGRESS: TaskStatus.DONE,
    DONE: TaskStatus.PENDING,
  };

  return prisma.task.update({
    where: { id: taskId },
    data: { status: next[task.status] },
  });
}
