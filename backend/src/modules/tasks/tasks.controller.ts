import { Request, Response, NextFunction } from "express";
import * as tasksService from "./tasks.service";

export async function getTasks(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await tasksService.getTasks(req.user.id, req.query as any);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}

export async function getTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await tasksService.getTask(req.user.id, req.params.id);
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function createTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await tasksService.createTask(req.user.id, req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function updateTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await tasksService.updateTask(req.user.id, req.params.id, req.body);
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function deleteTask(req: Request, res: Response, next: NextFunction) {
  try {
    await tasksService.deleteTask(req.user.id, req.params.id);
    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
}

export async function toggleTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await tasksService.toggleTask(req.user.id, req.params.id);
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}
