import { Component, Input } from '@angular/core';
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  templateUrl: './random.html',
  styleUrls: ['./random.css'],
  standalone: true
})
export class Random {
  @Input() max: number = 100;
  randomNumber: number = 0;

  constructor(private randomService: RandomService) {}

  generateRandom() {
    this.randomNumber = this.randomService.getRandom(this.max);
  }

  get comment(): string {
    return this.randomNumber <= 0.5 * this.max
      ? 'Liczba jest mniejsza lub równa połowie zakresu.'
      : 'Liczba jest większa niż połowa zakresu.';
  }

  get commentColor(): string {
    return this.randomNumber <= 0.5 * this.max ? 'green' : 'red';
  }
}
