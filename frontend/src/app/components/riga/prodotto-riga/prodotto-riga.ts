import { Component, inject, input, output } from '@angular/core';
import { Prodotto } from '../../../models/prodotto';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-prodotto-riga',
  styleUrl: './prodotto-riga.css',
  templateUrl: './prodotto-riga.html',
})
export class ProdottoRiga {
  quantita = input<number>(1);
  prodotto = input.required<Prodotto>();
  prezzo = input<number>();
  modalita = input.required<'gestione'|'carrello'|'ordine'>();
  aggiungi = output<Prodotto>();
  rimuovi = output<Prodotto>();
  modifica = output<Prodotto>();
  elimina= output<number>();
}
