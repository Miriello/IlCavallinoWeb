import { Component, computed, inject, signal } from '@angular/core';
import { IngredienteList } from '../../components/lists/ingrediente-list/ingrediente-list';
import { ProdottoList } from '../../components/lists/prodotto-list/prodotto-list';
import { IngredienteService } from '../../services/ingrediente';
import { ProdottoService } from '../../services/prodotto';
import { CategoriaProdotto, Prodotto } from '../../models/prodotto';
import { Ingrediente } from '../../models/ingrediente';
import { Card } from '../../components/cards/card/card';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [Card, ProdottoList, IngredienteList, FormsModule, CurrencyPipe],
  selector: 'app-prodotti',
  styleUrl: './prodotti.css',
  templateUrl: './prodotti.html',
})
export class Prodotti {
  private readonly ProdottoService = inject(ProdottoService)
  private readonly IngredienteService = inject(IngredienteService);
  
  prodotti = signal<Prodotto[]>([]);
  ingredienti = signal<Ingrediente[]>([]);
  ingredientiSelezionati=signal<Ingrediente[]>([]);
  errore='';
  idProdotto: number | null=null;
  nome='';
  categorie = Object.values(CategoriaProdotto);
  categoriaProdotto: CategoriaProdotto | null=null;
  descrizione='';
  prezzo=0;
  urlImg='';

  readonly ingredientiDisponibili = computed(()=> {
    return this.ingredienti().filter(ingrediente => !this.ingredientiSelezionati().some(i=>i.id===ingrediente.id));
  })
  

  caricaProdotti():void{
    this.ProdottoService.getProdotti().subscribe({
      next: (risposta) => {
        this.prodotti.set(risposta);
        console.log("Prodotti caricati con successo")
      },
      error: () => console.log("Errore nel caricamento dei prodotti")
    })
  }

  caricaIngredienti(): void{
    this.IngredienteService.getIngredienti().subscribe({
      next: (risposta) => {
        this.ingredienti.set(risposta);
        console.log("Ingredienti caricati con successo")
      },
      error: () => console.log("Errore nel caricamento degli ingredienti")
    })
  }

  creaProdotto(prodotto:Prodotto):void{
    this.ProdottoService.creaProdotto(prodotto).subscribe({
      next:()=> {
        this.resetForm();
        this.caricaProdotti();
        console.log("Prodotto creato con successo")
      },
      error: () => console.log("Errore nella creazione del prodotto")
    })
  }

//ingredienti in questo caso non è il signal della page ma il campo del prodotto
  aggiungiIngrediente(ingrediente:Ingrediente):void{
    if(!this.ingredientiSelezionati().some(i=>i.id==ingrediente.id)){
      this.ingredientiSelezionati.update(ingredienti=>[...ingredienti,ingrediente]);
      this.ingredienti.update(ingredienti=> ingredienti.filter(i=> i.id !== ingrediente.id))
    }
  }

  rimuoviIngrediente(ingrediente:Ingrediente):void{
    this.ingredientiSelezionati.update(ingredienti => ingredienti.filter(i => i.id !== ingrediente.id));
    this.ingredienti.update(ingredienti=> [...ingredienti,ingrediente]); 
  }

  selezionaProdotto(prodotto:Prodotto):void{
    this.idProdotto=prodotto.id;
    this.nome=prodotto.nome;
    this.categoriaProdotto=prodotto.categoriaProdotto;
    this.descrizione=prodotto.descrizione;
    this.prezzo=prodotto.prezzo;
    this.ingredientiSelezionati.set(prodotto.ingredienti);
    this.urlImg=prodotto.urlImg;
  }

  modificaProdotto(idProdotto:number, prodotto:Prodotto):void{
    this.ProdottoService.modificaProdotto(idProdotto,prodotto).subscribe({
      next:()=> {
        this.resetForm();
        this.caricaProdotti();
        console.log("Prodotto modificato con successo")
      },
      error: () => console.log("Errore nella modifica del prodotto")
    })
  }

  eliminaProdotto(idProdotto:number):void{
    this.ProdottoService.eliminaProdotto(idProdotto).subscribe({
      next:()=> {
        this.caricaProdotti();
        console.log("Prodotto eliminato con successo")
      },
      error: () => console.log("Errore nell'eliminazione del prodotto")
    })
  }

  salvaProdotto():void{
    this.errore='';
    if(this.nome==''){
      this.errore='Inserisci il nome del prodotto';
      return;
    }
    if(this.categoriaProdotto==null){
      this.errore='Associa al prodotto la sua categoria';
      return;
    }

    const prodotto:Prodotto = {
      id :this.idProdotto ?? 0,
      nome:this.nome,
      categoriaProdotto: this.categoriaProdotto,
      descrizione: this.descrizione,
      prezzo: this.prezzo,
      ingredienti: this.ingredientiSelezionati(),
      urlImg: this.urlImg
    }

    if(this.idProdotto!=null){
      this.modificaProdotto(this.idProdotto,prodotto);
    } else {
      this.creaProdotto(prodotto);
    }

  }

  resetForm():void{
    this.idProdotto=null;
    this.nome='';
    this.categoriaProdotto=null;
    this.descrizione='';
    this.prezzo=0.00;
    this.ingredientiSelezionati.set([]);
    this.urlImg='';
    this.errore='';
  }

  ngOnInit(): void {
    this.caricaProdotti();
    this.caricaIngredienti();
  }
  
}