import { api } from "./api";
import { TaskResponse, TasksResponse, GetTasksParams } from "@/types";

export async function getTasks(params: GetTasksParams): Promise<TasksResponse> {
  const res = await api.get<TasksResponse>("/tasks", { params });
  return res.data;
}

export async function getTask(id: string): Promise<TaskResponse> {
  const res = await api.get<TaskResponse>(`/tasks/${id}`);
  return res.data;
}

export async function createTask(data: {
  title: string;
  description?: string;
  status?: string;
}): Promise<TaskResponse> {
  const res = await api.post<TaskResponse>("/tasks", data);
  return res.data;
}

export async function updateTask(
  id: string,
  data: { title?: string; description?: string | null; status?: string }
): Promise<TaskResponse> {
  const res = await api.patch<TaskResponse>(`/tasks/${id}`, data);
  return res.data;
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/tasks/${id}`);
}

export async function toggleTask(id: string): Promise<TaskResponse> {
  const res = await api.patch<TaskResponse>(`/tasks/${id}/toggle`);
  return res.data;
}
