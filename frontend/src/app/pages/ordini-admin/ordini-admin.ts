import { Component, inject, signal } from '@angular/core';
import { OrdineService } from '../../services/ordine';
import { Card } from '../../components/cards/card/card';
import { OrdineList } from '../../components/lists/ordine-list/ordine-list';
import { Ordine } from '../../models/ordine';

@Component({
  imports: [Card, OrdineList],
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
  ngOnInit():void{
    this.caricaOrdini();
  }
}
