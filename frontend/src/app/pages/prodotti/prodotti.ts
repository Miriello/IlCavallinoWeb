import { Component } from '@angular/core';
import { IngredienteList } from '../../components/lists/ingrediente-list/ingrediente-list';

@Component({
  imports: [IngredienteList],
  selector: 'app-prodotti',
  styleUrl: './prodotti.css',
  templateUrl: './prodotti.html',
})
export class Prodotti {}
