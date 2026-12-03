import { Component, inject, input, output } from '@angular/core';
import { ProdottoService } from '../../../services/prodotto';
import { Prodotto } from '../../../models/prodotto';

@Component({
  imports: [],
  selector: 'app-prodotto-list',
  styleUrl: './prodotto-list.css',
  templateUrl: './prodotto-list.html',
})
export class ProdottoList {
  private readonly prodottoService = inject(ProdottoService);
  prodotto = input.required<Prodotto>();
  modalita = input.required<'gestione'|'associazione'|'lettura'>;
  aggiungi = output<Prodotto>();
  rimuovi = output<Prodotto>();
  modifica = output<Prodotto>();
  elimina= output<number>();
}
