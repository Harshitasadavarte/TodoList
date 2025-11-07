import { Category } from "../models/category.model";

export class CategoryService {
  private categories: Category[] = [];

  getAll(): Category[] {
    return this.categories;
  }

  add(category: Category) {
    this.categories.push({ ...category, id: String(Date.now()) });
  }
}
