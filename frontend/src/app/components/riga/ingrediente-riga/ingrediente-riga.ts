import { Component, input, output } from '@angular/core';
import { Ingrediente } from '../../../models/ingrediente';

@Component({
  imports: [],
  selector: 'app-ingrediente-riga',
  styleUrl: './ingrediente-riga.css',
  templateUrl: './ingrediente-riga.html',
})
export class IngredienteRiga {
  ingrediente = input.required<Ingrediente>();
  modalita = input.required<'gestione'|'associazione'|'lettura'>();
  aggiungi = output<Ingrediente>();
  rimuovi = output<Ingrediente>();
  modifica = output<Ingrediente>();
  elimina= output<number>();

}
