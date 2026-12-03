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
  aggiungi = output<Ingrediente>();
  rimuovi = output<Ingrediente>();
}
