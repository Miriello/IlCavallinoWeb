import { Component, inject, signal } from '@angular/core';
import { Card } from '../../components/cards/card/card';
import { AllergeneList } from '../../components/lists/allergene-list/allergene-list';
import { AllergeneService } from '../../services/allergene';
import { Allergene } from '../../models/allergene';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [Card,AllergeneList, FormsModule],
  selector: 'app-allergeni-page',
  styleUrl: './allergeni.css',
  templateUrl: './allergeni.html',
})
export class Allergeni {
  private readonly allergeneService = inject(AllergeneService);
  allergeni = signal<Allergene[]>([]);
  nome = '';
  errore='';
  idAllergene: number |null=null;


  caricaAllergeni():void{
    this.allergeneService.getAllergeni().subscribe({
      next:(risposta) => {this.allergeni.set(risposta)
        console.log("Allergeni caricati con successo")
      },
      error: () => console.log("Errore nel caricamento degli allergeni")
    })

  }

  creaAllergene(allergene:Allergene):void{
    this.allergeneService.creaAllergene(allergene).subscribe({
      next:()=>{
        this.resetForm();
        this.caricaAllergeni();
        console.log("Allergene creato con successo")
      },
      error:() => console.log("Errore nella creazione dell'allergene")
    })
  }

  modificaAllergene(idAllergene:number , allergene:Allergene):void{
    this.allergeneService.modificaAllergene(idAllergene,allergene).subscribe({
      next:()=> {this.resetForm(); this.caricaAllergeni()
        console.log("Allergene modificato con successo")
      },
      error: () => console.log("Errore nella modifica dell'allergene")
    });
  }

  eliminaAllergene(idAllergene:number):void{
    this.allergeneService.eliminaAllergene(idAllergene).subscribe({
      next: () => {this.caricaAllergeni()
        console.log("Allergene eliminato con successo")
      },
      error: () => console.log("Errore nell'eliminazione dell'allergene")
    })
  }

  selezionaAllergene(allergene:Allergene):void{
    this.idAllergene=allergene.id;
    this.nome=allergene.nome;
  }

  salvaAllergene():void{
    this.errore='';
    if(this.nome == '' ){
      this.errore="Inserisci il nome dell'allergene!";
      return ;
    }

    const allergene: Allergene = {
        id: this.idAllergene ?? 0,
        nome: this.nome
    };

    if (this.idAllergene!= null){
      this.modificaAllergene(this.idAllergene, allergene);
       } else {
      this.creaAllergene(allergene);
      }
  }

  resetForm():void{
    this.idAllergene= null;
    this.nome='';
    this.errore='';
  }

  ngOnInit():void{
    this.caricaAllergeni();
  }

}
