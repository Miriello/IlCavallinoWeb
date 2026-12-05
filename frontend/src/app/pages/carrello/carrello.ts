import { Component, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CarrelloService } from '../../services/carrello';
import { inject } from '@angular/core';
import { signal } from '@angular/core';
import { RigaCarrello } from '../../models/rigaCarrello';
import { Card } from '../../components/cards/card/card';
import { ProdottoList } from '../../components/lists/prodotto-list/prodotto-list';
import { Prodotto } from '../../models/prodotto';
import { CurrencyPipe } from '@angular/common';
import { OrdineService } from '../../services/ordine';

@Component({
  imports: [Card, ProdottoList, RouterLink, CurrencyPipe],
  selector: 'app-carrello',
  styleUrl: './carrello.css',
  templateUrl: './carrello.html',
})
export class Carrello {
  readonly carrelloService = inject(CarrelloService);
  private readonly ordineService = inject(OrdineService);
  private readonly router = inject(Router);

  caricaCarrello():void{
    this.carrelloService.getCarrello().subscribe({
      next:(risposta)=> {
        this.carrelloService.aggiornaCarrello(risposta);
        console.log("Carrello caricato con successo")
      },
      error: () => console.log("Errore nel caricamento del carrello")
    })
  }

  aumentaQuantita(prodotto:Prodotto):void{
    this.carrelloService.modificaCarrello(prodotto.id,true).subscribe({
      next:(risposta) => {
        this.carrelloService.aggiornaCarrello(risposta);
        console.log("Quantita del prodotto aumentata con success")
      },
      error: () => console.log("Errore nell'aumento della quantita del prodotto")
    })
  }

  diminuisciQuantita(prodotto:Prodotto):void{
    this.carrelloService.modificaCarrello(prodotto.id,false).subscribe({
      next:(risposta)=>{
        this.carrelloService.aggiornaCarrello(risposta);
        console.log("Quantita del prodotto diminuita con successo")
      },
      error: () => console.log("Errore nella diminuizione della quantita del prodotto")
    })
  }

  eliminaProdotto(idProdotto:number):void{
    this.carrelloService.eliminaProdottoDalCarrello(idProdotto).subscribe({
      next:(risposta)=> {
        this.carrelloService.aggiornaCarrello(risposta);
        console.log("Prodotto eliminato correttamente dal carrello")
      },
      error: () => console.log("Errore nell'eliminazione del prodotto dal carrello")
    })
  }

  svuotaCarrello():void{
    this.carrelloService.svuotaCarrello().subscribe({
      next:(risposta)=> {
        this.carrelloService.aggiornaCarrello(risposta);
        console.log("Carrello svuotato con successo")
      },
      error: () => console.log("Errore nello svuotamento del carrello")
    })
  }

  confermaOrdine():void{
        if(this.carrelloService.numeroProdottiCarrello() === 0){
          return;
        }
        this.ordineService.creaOrdine().subscribe({
          next: ()=>{
            this.carrelloService.resettaCarrello();
            this.router.navigate(['/mieiOrdini'])
          },
          error: () => {
            console.log("Errore nella creazione dell'ordine");
          }
        })
    }
  
  ngOnInit(): void {
    this.caricaCarrello();
  }
}
