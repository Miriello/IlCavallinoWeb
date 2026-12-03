import { Component, inject, signal } from '@angular/core';
import { Card } from '../../components/cards/card/card';
import { AllergeneList } from '../../components/lists/allergene-list/allergene-list';
import { AllergeneService } from '../../services/allergene';
import { Allergene } from '../../models/allergene';

@Component({
  imports: [Card,AllergeneList],
  selector: 'app-allergeni-page',
  styleUrl: './allergeni.css',
  templateUrl: './allergeni.html',
})
export class Allergeni {
  private readonly allergeneService = inject(AllergeneService);
  allergeni = signal<Allergene[]>([]);

  onInit():void{
    this.allergeneService.getAllergeni().subscribe({
      next:(risposta) => {
        this.allergeni.set(risposta);
      }
    })

  }

  modificaAllergene(idAllergene:number , allergene:Allergene):void{
    this.allergeneService.modificaAllergene;
  }

  rimuoviAllergene(idAllergene:number):void{
    this.allergeneService.eliminaAllergene(idAllergene);
  }

}
