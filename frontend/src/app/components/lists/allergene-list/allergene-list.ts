import { Component, input, output } from '@angular/core';
import { Allergene } from '../../../models/allergene';

@Component({
  imports: [],
  selector: 'app-allergene-list',
  styleUrl: './allergene-list.css',
  templateUrl: './allergene-list.html',
})
export class AllergeneList {
  allergene = input.required<Allergene>();
  modalita = input.required<'gestione'|'associazione'|'lettura'>();
  aggiungi = output<Allergene>();
  rimuovi = output<Allergene>();
  modifica = output<Allergene>();
  elimina = output<number>();
}
