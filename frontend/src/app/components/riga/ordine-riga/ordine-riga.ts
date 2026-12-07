import { Component, inject, input, output } from '@angular/core';
import { Ordine } from '../../../models/ordine';
import { CurrencyPipe } from '@angular/common';
import { ProdottoRiga } from '../prodotto-riga/prodotto-riga';

@Component({
  imports: [ProdottoRiga, CurrencyPipe],
  selector: 'app-ordine-riga',
  styleUrl: './ordine-riga.css',
  templateUrl: './ordine-riga.html',
})
export class OrdineRiga {
  ordine = input.required<Ordine>();
  modalita = input.required<'admin'|'user'>();
  mostraDettagli =false;
  elimina = output<number>();
}
