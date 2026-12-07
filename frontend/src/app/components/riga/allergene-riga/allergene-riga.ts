import { Component, input, output } from '@angular/core';
import { Allergene } from '../../../models/allergene';

@Component({
  imports: [],
  selector: 'app-allergene-riga',
  styleUrl: './allergene-riga.css',
  templateUrl: './allergene-riga.html',
})
export class AllergeneRiga {
  allergene = input.required<Allergene>();
  modalita = input.required<'gestione'|'associazione'|'lettura'>();
  aggiungi = output<Allergene>();
  rimuovi = output<Allergene>();
  modifica = output<Allergene>();
  elimina = output<number>();
}
