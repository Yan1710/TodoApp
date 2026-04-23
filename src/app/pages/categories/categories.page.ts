import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonInput, IonButton, IonText,
  IonList, IonLabel, IonButtons
} from '@ionic/angular/standalone';

import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonInput, IonButton, IonText,
    IonList, IonLabel, IonButtons
  ]
})
export class CategoriesPage {

  categories: Category[] = [];
  newCategory = '';
  editingCategoryId: string | null = null;

  constructor(private categoryService: CategoryService) {
    this.loadCategories();
  }

  loadCategories() {
    this.categories = this.categoryService.getCategories();
  }

addCategory() {
  if (!this.newCategory.trim()) return;

  if (this.editingCategoryId) {
    this.categoryService.updateCategory({
      id: this.editingCategoryId,
      name: this.newCategory
    });

    this.editingCategoryId = null;
  } else {
    this.categoryService.addCategory(this.newCategory);
  }

  this.newCategory = '';
  this.loadCategories();
}

  deleteCategory(id: string) {
    this.categoryService.deleteCategory(id);
    this.loadCategories();
  }

  editCategory(category: Category) {
  this.newCategory = category.name;
  this.editingCategoryId = category.id;
}
}