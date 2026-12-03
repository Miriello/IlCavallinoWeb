import { Component, inject, OnInit, signal } from '@angular/core';
import { AllergeneList } from '../../components/lists/allergene-list/allergene-list';
import { Card } from '../../components/cards/card/card';
import { IngredienteList } from '../../components/lists/ingrediente-list/ingrediente-list';
import { FormsModule } from '@angular/forms';
import { IngredienteService } from '../../services/ingrediente';
import { AllergeneService } from '../../services/allergene';
import { Ingrediente } from '../../models/ingrediente';
import { Allergene } from '../../models/allergene';
import { Observable } from 'rxjs';

@Component({
  imports: [Card, IngredienteList,AllergeneList, FormsModule],
  selector: 'app-ingredienti',
  styleUrl: './ingredienti.css',
  templateUrl: './ingredienti.html',
})
export class Ingredienti implements OnInit{
  private readonly IngredienteService = inject(IngredienteService);
  private readonly AllergeneService = inject(AllergeneService)

  ingredienti = signal<Ingrediente[]>([]);
  allergeni = signal<Allergene[]>([]);

  caricaIngredienti():void{
    this.IngredienteService.getIngredienti().subscribe({
      next: (risposta) => {
        this.ingredienti.set(risposta);
      }
    })
  }

  caricaAllergeni(): void{
    this.AllergeneService.getAllergeni().subscribe({
      next: (risposta) => {
        this.allergeni.set(risposta);
      }
    })
  }

  modificaIngrediente(idIngrediente:number, ingrediente:Ingrediente): Observable<Ingrediente>{
    this.IngredienteService.modificaIngrediente(idIngrediente,ingrediente);
  }

  rimuoviIngrediente(idIngrediente:number):void{
    this.IngredienteService.eliminaIngrediente(idIngrediente);
  }

  ngOnInit(): void {
    this.caricaIngredienti();
    this.caricaAllergeni();
  }
  
}
