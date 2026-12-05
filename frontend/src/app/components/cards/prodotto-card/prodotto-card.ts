import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Prodotto } from '../../../models/prodotto';

@Component({
  selector: 'app-prodotto-card',
  imports: [CurrencyPipe],
  templateUrl: './prodotto-card.html',
  styleUrl: './prodotto-card.css'
})
export class ProdottoCard {

  prodotto = input.required<Prodotto>();
  aggiungi = output<number>();

  mostraAllergeni = false;
  mostraIngredienti=false;

  mostraAllergeniFunc(){
    this.mostraAllergeni=!this.mostraAllergeni;
    this.mostraIngredienti= false;
  }

  mostraIngredientiFunc(){
    this.mostraIngredienti= !this.mostraIngredienti
    this.mostraAllergeni= false;
  }


  aggiungiAlCarrello(): void {
    this.aggiungi.emit(this.prodotto().id);
  }
}