import { Component, input, output } from '@angular/core';
import { Ingrediente } from '../../../models/ingrediente';

@Component({
  imports: [],
  selector: 'app-ingrediente-list',
  styleUrl: './ingrediente-list.css',
  templateUrl: './ingrediente-list.html',
})
export class IngredienteList {
  ingrediente = input.required<Ingrediente>();
  modalita = input.required<'gestione'|'associazione'|'lettura'>();
  aggiungi = output<Ingrediente>();
  rimuovi = output<Ingrediente>();
  modifica = output<Ingrediente>();
  elimina= output<number>();

}
