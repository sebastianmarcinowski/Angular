import { Injectable } from '@angular/core';

export interface Person{
  firstName?: string;
  familyName?: string;
  age?: number;
  address: {
    city?: string;
    street?: string;
    postalCode?: string;
  }
}

@Injectable({
  providedIn: 'root',
})
export class PersonService {

}
