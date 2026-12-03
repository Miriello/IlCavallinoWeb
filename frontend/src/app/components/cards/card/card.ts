import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  titolo = input<string>('');
}
