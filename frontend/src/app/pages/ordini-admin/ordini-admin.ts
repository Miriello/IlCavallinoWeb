import { Component, inject, signal } from '@angular/core';
import { OrdineService } from '../../services/ordine';
import { Card } from '../../components/cards/card/card';
import { Ordine } from '../../models/ordine';
import { OrdineRiga } from '../../components/riga/ordine-riga/ordine-riga';

@Component({
  imports: [Card, OrdineRiga],
  selector: 'app-ordini-page-admin',
  styleUrl: './ordini-admin.css',
  templateUrl: './ordini-admin.html',
})
export class OrdiniAdmin {
  private readonly ordiniService = inject(OrdineService);
  ordini = signal<Ordine[]>([]);

  caricaOrdini():void{
    this.ordiniService.getOrdini().subscribe({
      next:(risposta)=> this.ordini.set(risposta)
    })
  }
  eliminaOrdine(idOrdine:number):void{
    this.ordiniService.eliminaOrdine(idOrdine).subscribe({
      next:() => {console.log("Ordine eliminato correttamente")
        this.caricaOrdini();
      },
      error:()=> console.log("Errore nell'eliminazione dell'ordine")
    })
  }

  ngOnInit():void{
    this.caricaOrdini();
  }
}
