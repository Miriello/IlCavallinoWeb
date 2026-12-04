import { Component, inject, OnInit, signal } from '@angular/core';
import { AllergeneList } from '../../components/lists/allergene-list/allergene-list';
import { Card } from '../../components/cards/card/card';
import { IngredienteList } from '../../components/lists/ingrediente-list/ingrediente-list';
import { FormsModule } from '@angular/forms';
import { IngredienteService } from '../../services/ingrediente';
import { AllergeneService } from '../../services/allergene';
import { Ingrediente } from '../../models/ingrediente';
import { Allergene } from '../../models/allergene';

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
  idIngrediente: number | null=null ;
  nome='';
  scadenza='';
  errore='';

  allergeni = signal<Allergene[]>([]);
  allergeniSelezionati=signal<Allergene[]>([]);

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

  creaIngrediente(ingrediente:Ingrediente):void{
    this.IngredienteService.creaIngrediente(ingrediente).subscribe({
      next: () => {
        this.resetForm(); 
        this.caricaIngredienti();
      }
    })
  }

  salvaIngrediente():void{
    if(this.nome==''){
      this.errore="Inserisci il nome dell'ingrediente";
      return;
    }
    const ingrediente: Ingrediente = {
      id: this.idIngrediente ?? 0,
      nome: this.nome,
      allergeni: this.allergeniSelezionati()
    };

    if(this.idIngrediente!=null){
      this.modificaIngrediente(this.idIngrediente,ingrediente);
    } else {
      this.creaIngrediente(ingrediente);
    }

  }

  modificaIngrediente(idIngrediente:number, ingrediente:Ingrediente): void{
    this.IngredienteService.modificaIngrediente(idIngrediente,ingrediente).subscribe({
      next: () =>  {
        this.resetForm();
        this.caricaIngredienti();
      }
    })
  }

  eliminaIngrediente(idIngrediente:number):void{
    this.IngredienteService.eliminaIngrediente(idIngrediente).subscribe({
      next: ()=> {
        this.resetForm;
        this.caricaIngredienti;
      }
    })
  }

  selezionaIngrediente(ingrediente:Ingrediente):void{
    this.idIngrediente=ingrediente.id;
    this.nome=ingrediente.nome;
    this.allergeniSelezionati.set(ingrediente.allergeni);
  }

  aggiungiAllergene(allergene:Allergene):void{
    if(!this.allergeniSelezionati().some(a=>a.id==allergene.id)){
      this.allergeniSelezionati.update(elenco=> [...elenco,allergene]);
    }
  }

  rimuoviAllergene(allergene:Allergene):void{
    this.allergeniSelezionati.update(elenco => elenco.filter(a => a.id !== allergene.id));
  }

  resetForm():void{
    this.idIngrediente=null;
    this.nome='';
    this.scadenza='';
    this.allergeniSelezionati.set([]);
  }

  ngOnInit(): void {
    this.caricaIngredienti();
    this.caricaAllergeni();
  }
  
}
