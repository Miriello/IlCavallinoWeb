import { Component, inject, signal } from '@angular/core';
import { OrdineService } from '../../services/ordine';
import { Ordine } from '../../models/ordine';
import { Card } from '../../components/cards/card/card';
import { OrdineList } from '../../components/lists/ordine-list/ordine-list';

@Component({
  imports: [Card, OrdineList],
  selector: 'app-ordini-page',
  styleUrl: './ordini.css',
  templateUrl: './ordini.html',
})
export class Ordini {
  private ordiniService = inject(OrdineService);

  ordini= signal<Ordine[]>([]);

  caricaMieiOrdini():void{
    this.ordiniService.getMieiOrdini().subscribe({
      next:(risposta)=> this.ordini.set(risposta)
    })
  }

  ngOnInit(): void {
    this.caricaMieiOrdini();
  }
}
