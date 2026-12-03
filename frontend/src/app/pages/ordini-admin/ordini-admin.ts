import { Component, inject } from '@angular/core';
import { OrdineService } from '../../services/ordine';
import { Observable } from 'rxjs';
import { Ordine } from '../../models/ordine';

@Component({
  imports: [OrdiniAdmin],
  selector: 'app-ordini-admin',
  styleUrl: './ordini-admin.css',
  templateUrl: './ordini-admin.html',
})
export class OrdiniAdmin {
  private readonly ordiniService = inject(OrdineService);

  caricaOrdini():Observable<Ordine>{
    this.ordiniService.getOrdini();
  }
  ngOnInit():void{
    this.caricaOrdini();
  }
}
