import { Component, inject, input, output } from '@angular/core';
import { OrdineService } from '../../../services/ordine';
import { Ordine } from '../../../models/ordine';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-ordine-list',
  styleUrl: './ordine-list.css',
  templateUrl: './ordine-list.html',
})
export class OrdineList {
  private readonly OrdineService = inject(OrdineService);
  ordine = input.required<Ordine>();
  modalita = input.required<'admin'|'user'>;
}
