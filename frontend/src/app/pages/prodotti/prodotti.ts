import { Component, inject, signal } from '@angular/core';
import { IngredienteList } from '../../components/lists/ingrediente-list/ingrediente-list';
import { ProdottoList } from '../../components/lists/prodotto-list/prodotto-list';
import { IngredienteService } from '../../services/ingrediente';
import { ProdottoService } from '../../services/prodotto';
import { Prodotto } from '../../models/prodotto';
import { Ingrediente } from '../../models/ingrediente';
import { Card } from '../../components/cards/card/card';

@Component({
  imports: [Card, ProdottoList, IngredienteList],
  selector: 'app-prodotti',
  styleUrl: './prodotti.css',
  templateUrl: './prodotti.html',
})
export class Prodotti {
  private readonly ProdottoService = inject(ProdottoService)
  private readonly IngredienteService = inject(IngredienteService);
  
  prodotti = signal<Prodotto[]>([]);
  ingredienti = signal<Ingrediente[]>([]);
  

  caricaProdotti():void{
    this.ProdottoService.getProdotti().subscribe({
      next: (risposta) => {
        this.prodotti.set(risposta);
      }
    })
  }

  caricaIngredienti(): void{
    this.IngredienteService.getIngredienti().subscribe({
      next: (risposta) => {
        this.ingredienti.set(risposta);
      }
    })
  }

  modificaProdotto(idProdotto:number, prodotto:Prodotto):void{
    this.ProdottoService.modificaProdotto(idProdotto,prodotto);
  }

  eliminaProdotto(idProdotto:number):void{
    this.ProdottoService.eliminaProdotto(idProdotto);
  }

  ngOnInit(): void {
    this.caricaProdotti();
    this.caricaIngredienti();
  }
  
}