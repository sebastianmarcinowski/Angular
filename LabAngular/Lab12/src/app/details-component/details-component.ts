import { Component, signal, inject } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {LocalStorageService} from '../services/local-storage.service';

@Component({
  selector: 'app-details-component',
  imports: [
    RouterLink
  ],
  templateUrl: './details-component.html',
  styleUrl: './details-component.css',
})
export class DetailsComponent {
  person: any = null;
  private activatedRoute = inject(ActivatedRoute);
  private localStorageService = inject(LocalStorageService);

  constructor() {
    this.activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.person = this.localStorageService.getByIndex(id);
      }
    });
  }
}
