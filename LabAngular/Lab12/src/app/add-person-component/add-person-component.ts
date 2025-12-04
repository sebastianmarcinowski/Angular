import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {LocalStorageService} from '../services/local-storage.service';
import {Person} from '../person-service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-add-person-component',
  imports: [
    FormsModule
  ],
  templateUrl: './add-person-component.html',
  styleUrl: './add-person-component.css',
})
export class AddPersonComponent {
  constructor(private localStorageService: LocalStorageService, private router: Router) {}

  person: Person = {
    address: {}
  }

  save() {
    this.localStorageService.addItem(this.person);
    this.router.navigate(['/']);
  }
}
