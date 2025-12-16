import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, RouterLink, RouterModule} from '@angular/router';
import {Person} from '../person';
import {PersonService} from '../person-service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-details-component',
  standalone: true,
  templateUrl: './details-component.html',
  styleUrls: ['./details-component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    RouterLink
  ]
})
export class DetailsComponent implements OnInit {
  person: Person | undefined = undefined;
  private activatedRoute = inject(ActivatedRoute);
  private crDef = inject(ChangeDetectorRef);
  constructor(private personService: PersonService) {
  }

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      const id = Number(params['id']);
      this.personService.getPersonById(id).subscribe(person => {
        this.person = person;
        this.crDef.detectChanges();
      });
    });
  }
}
