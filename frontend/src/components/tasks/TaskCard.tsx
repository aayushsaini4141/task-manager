"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { MoreVertical, Pencil, Trash2, RefreshCw } from "lucide-react";
import { Task, TaskStatus } from "@/types";
import { toggleTask } from "@/lib/tasksApi";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; variant: "default" | "secondary" | "outline" }
> = {
  PENDING: { label: "Pending", variant: "outline" },
  IN_PROGRESS: { label: "In Progress", variant: "secondary" },
  DONE: { label: "Done", variant: "default" },
};

const NEXT_STATUS: Record<TaskStatus, string> = {
  PENDING: "IN_PROGRESS",
  IN_PROGRESS: "DONE",
  DONE: "PENDING",
};

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskCard({ task, onEdit, onDelete }: Props) {
  const queryClient = useQueryClient();

  const toggleMutation = useMutation({
    mutationFn: () => toggleTask(task.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const config = STATUS_CONFIG[task.status];

  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardContent className="flex-1 pt-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base leading-snug line-clamp-2 flex-1">
            {task.title}
          </h3>
          <DropdownMenu>
            <DropdownMenuTrigger className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-accent transition-colors cursor-pointer shrink-0">
              <MoreVertical className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toggleMutation.mutate()}
                disabled={toggleMutation.isPending}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Mark as {NEXT_STATUS[task.status].replace("_", " ")}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => onDelete(task)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {task.description && (
          <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
            {task.description}
          </p>
        )}
      </CardContent>

      <CardFooter className="pt-0 pb-4 flex items-center justify-between">
        <Badge variant={config.variant}>{config.label}</Badge>
        <span className="text-xs text-muted-foreground">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </CardFooter>
    </Card>
  );
}
