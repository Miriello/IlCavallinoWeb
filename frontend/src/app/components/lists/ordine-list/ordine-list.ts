import { Component, inject, input, output } from '@angular/core';
import { Ordine } from '../../../models/ordine';
import { CurrencyPipe } from '@angular/common';
import { ProdottoList } from '../prodotto-list/prodotto-list';

@Component({
  imports: [ProdottoList, CurrencyPipe],
  selector: 'app-ordine-list',
  styleUrl: './ordine-list.css',
  templateUrl: './ordine-list.html',
})
export class OrdineList {
  ordine = input.required<Ordine>();
  modalita = input.required<'admin'|'user'>();
  mostraDettagli =false;
  elimina = output<number>();
}
