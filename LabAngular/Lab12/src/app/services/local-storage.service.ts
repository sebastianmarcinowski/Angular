import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  constructor() {
  }

  setItem(key: string, value: any): void {
    try {
      const jsonValue = JSON.stringify(value);
      localStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error('Error saving to localStorage', error);
    }
  }

  getItem<T>(key: string): T | null {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Error reading from local storage', error);
      return null;
    }
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  clear(): void {
    localStorage.clear();
  }

  getAll<T>(): T[] {
    return this.getItem<T[]>('items') ?? [];
  }

  getByIndex<T>(index: number): T | null {
    const arr = this.getAll<T>();
    return arr[index] ?? null;
  }

  addItem<T>(item: T): void {
    const arr = this.getAll<T>();
    arr.push(item);
    this.setItem('items', arr);
  }

  deleteByIndex(index: number): void {
    const arr = this.getAll<any>();
    arr.splice(index, 1);
    this.setItem('items', arr);
  }
}
