import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import {
  CreateTaskSchema,
  UpdateTaskSchema,
  GetTasksQuerySchema,
  TaskIdParamSchema,
} from "./tasks.schema";
import * as tasksController from "./tasks.controller";

const router = Router();

router.use(authenticate);

router.get("/", validate(GetTasksQuerySchema, "query"), tasksController.getTasks);
router.post("/", validate(CreateTaskSchema), tasksController.createTask);
router.get("/:id", validate(TaskIdParamSchema, "params"), tasksController.getTask);
router.patch("/:id", validate(TaskIdParamSchema, "params"), validate(UpdateTaskSchema), tasksController.updateTask);
router.delete("/:id", validate(TaskIdParamSchema, "params"), tasksController.deleteTask);
router.patch("/:id/toggle", validate(TaskIdParamSchema, "params"), tasksController.toggleTask);

export default router;
