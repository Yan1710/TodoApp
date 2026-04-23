import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonItem, IonInput, IonSelect, IonSelectOption,
  IonCard, IonCheckbox, IonLabel, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';

import { TaskService } from '../services/task.service';
import { CategoryService } from '../services/category.service';
import { Task } from '../models/task.model';
import { Category } from '../models/category.model';
import { RouterModule } from '@angular/router';
import { RemoteConfigService } from '../services/remote-config.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonItem, IonInput, IonSelect, IonSelectOption,
    IonCard, IonCheckbox, IonLabel,
    IonRefresher, IonRefresherContent
  ]
})
export class HomePage implements OnInit{

  tasks: Task[] = [];
  categories: Category[] = [];
  newTask = '';
  selectedCategory = '';
  showCategories = true;

  constructor(
    private taskService: TaskService,
    private categoryService: CategoryService,
   private remoteConfigService: RemoteConfigService
  ) {}
  async ngOnInit() {
    await this.loadRemoteConfig();
    this.loadData();
  }

   private async loadRemoteConfig() {
    try {
      await this.remoteConfigService.loadConfig();
    } catch (e) {
      console.error('Remote Config fetch failed:', e);
    }
    this.showCategories = this.remoteConfigService.getShowCategories();
  }

   async handleRefresh(event: any) {
    await this.loadRemoteConfig();
    this.loadData();
    event.target.complete();
  }

  loadData() {
    this.tasks = this.taskService.getTasks();
    this.categories = this.categoryService.getCategories();
  }

  addTask() {
    if (!this.newTask.trim()) return;

    this.taskService.addTask(this.newTask, this.selectedCategory);
    this.newTask = '';
    this.loadData();
  }

  toggleTask(id: string) {
    this.taskService.toggleTask(id);
    this.loadData();
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
    this.loadData();
  }

  filterTasks(categoryId: string) {
    if (!categoryId) {
      this.loadData();
    } else {
      this.tasks = this.taskService.filterByCategory(categoryId);
    }
  }

  trackById(index: number, item: any) {
    return item.id;
  }

  ionViewWillEnter() {
  this.loadData();
}
}