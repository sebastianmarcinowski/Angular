import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  standalone: true,
  imports: [FormsModule]
})
export class List {
  val: string = '';
  items: string[] = [];

  addItem() {
    if (this.val.trim()) {
      this.items.push(this.val.trim());
      this.val = '';
    }
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}
