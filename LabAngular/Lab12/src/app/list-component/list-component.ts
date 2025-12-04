import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LocalStorageService} from '../services/local-storage.service';

@Component({
  selector: 'app-list-component',
  imports: [
    RouterLink
  ],
  templateUrl: './list-component.html',
  styleUrl: './list-component.css',
})
export class ListComponent {
  items: any[] = [];
    constructor(private localStorageService: LocalStorageService, private router: Router) {}

  ngOnInit(): void {
    this.items = this.localStorageService.getAll<any>();
  }

  delete(index: number): void {
    this.localStorageService.deleteByIndex(index);
    this.items.splice(index, 1);
  }}
