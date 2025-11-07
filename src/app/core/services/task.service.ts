import { Task } from "../models/task.model";

export class TaskService {
  private tasks: Task[] = [];

  getAll(): Task[] {
    return this.tasks;
  }

  add(task: Task) {
    this.tasks.push({ ...task, id: String(Date.now()) });
  }

  remove(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
