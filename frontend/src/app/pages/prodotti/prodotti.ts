import { Component, inject, signal } from '@angular/core';
import { IngredienteList } from '../../components/lists/ingrediente-list/ingrediente-list';
import { ProdottoList } from '../../components/lists/prodotto-list/prodotto-list';
import { IngredienteService } from '../../services/ingrediente';
import { ProdottoService } from '../../services/prodotto';
import { CategoriaProdotto, Prodotto } from '../../models/prodotto';
import { Ingrediente } from '../../models/ingrediente';
import { Card } from '../../components/cards/card/card';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [Card, ProdottoList, IngredienteList, FormsModule],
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

  creaProdotto(prodotto:Prodotto):void{
    this.ProdottoService.creaProdotto(prodotto).subscribe({
      next:()=> {
        this.resetForm();
        this.caricaProdotti();
      }
    })
  }

//ingredienti in questo caso non è il signal della page ma il campo del prodotto
  aggiungiIngrediente(ingrediente:Ingrediente):void{
    if(!this.ingredientiSelezionati().some(i=>i.id==ingrediente.id)){
      this.ingredientiSelezionati.update(ingredienti=>[...ingredienti,ingrediente]);
    }
  }

  rimuoviIngrediente(ingrediente:Ingrediente):void{
    this.ingredientiSelezionati.update(ingredienti => ingredienti.filter(i => i.id !== ingrediente.id));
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
      }
    })
  }

  eliminaProdotto(idProdotto:number):void{
    this.ProdottoService.eliminaProdotto(idProdotto).subscribe({
      next:()=> {
        this.caricaProdotti();
      }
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
  }

  ngOnInit(): void {
    this.caricaProdotti();
    this.caricaIngredienti();
  }
  
}