import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private STORAGE_KEY = 'categories';

  getCategories(): Category[] {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  }

  saveCategories(categories: Category[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(categories));
  }

  addCategory(name: string) {
    const categories = this.getCategories();

    categories.push({
      id: new Date().getTime().toString(),
      name
    });

    this.saveCategories(categories);
  }

  deleteCategory(id: string) {
    const categories = this.getCategories().filter(c => c.id !== id);
    this.saveCategories(categories);
  }

  updateCategory(updated: Category) {
    const categories = this.getCategories().map(c =>
      c.id === updated.id ? updated : c
    );
    this.saveCategories(categories);
  }
}