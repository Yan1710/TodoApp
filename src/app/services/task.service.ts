import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private STORAGE_KEY = 'tasks';

  getTasks(): Task[] {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  }

  saveTasks(tasks: Task[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  addTask(title: string, categoryId?: string) {
    const tasks = this.getTasks();

    tasks.push({
      id: new Date().getTime().toString(),
      title,
      completed: false,
      categoryId
    });

    this.saveTasks(tasks);
  }

  toggleTask(id: string) {
    const tasks = this.getTasks().map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );

    this.saveTasks(tasks);
  }

  deleteTask(id: string) {
    const tasks = this.getTasks().filter(t => t.id !== id);
    this.saveTasks(tasks);
  }

  filterByCategory(categoryId: string) {
    return this.getTasks().filter(t => t.categoryId === categoryId);
  }
}