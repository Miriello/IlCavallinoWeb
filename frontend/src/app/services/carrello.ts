import { HttpClient } from '@angular/common/http';
import { Injectable, inject, Service, signal, computed } from '@angular/core';
import { RigaCarrello } from '../models/rigaCarrello';
import { Carrello } from '../models/carrello';
import { Observable, tap } from 'rxjs';

@Service()
export class CarrelloService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl= 'http://localhost:8080/api/carrello';
    private readonly carrello = signal<RigaCarrello[]>([]);

    getCarrello():Observable<Carrello>{
        return this.http.get<Carrello>(this.apiUrl);
    }
    aggiornaCarrello(carrello:Carrello):void{
        this.carrello.set(carrello.elenco);
    }

    resettaCarrello():void{
        this.carrello.set([]);
    }

    aggiungiAlCarrello(id: number, quantita: number): Observable<Carrello> {
    return this.http.post<Carrello>(this.apiUrl, null,{ params: { idProdotto: id, quantita } });
    }

    svuotaCarrello():Observable<Carrello>{
        return this.http.delete<Carrello>(`${this.apiUrl}/svuota`);
    }

    eliminaProdottoDalCarrello(id:number):Observable<Carrello>{
        return this.http.delete<Carrello>(`${this.apiUrl}/elimina/${id}`);
    }
    
    modificaCarrello(idProdotto:number, aumento:boolean):Observable<Carrello>{
        return this.http.put<Carrello>(this.apiUrl,null,{params: {idProdotto, aumento}});
    }

    readonly numeroProdottiCarrello= computed(()=>{
        const carrello=this.carrello();
        let quantita=0;
        if(carrello===null){
            return quantita;
        }
        for(let rigaCarrello of this.carrello()){
            quantita+=rigaCarrello.unita;
        }
        return quantita;
    });

    readonly importoCarrello= computed(()=>{
        const carrello=this.carrello();
        let totale =0;
        if(carrello===null){
            return totale;
        }
        for(let rigaCarrello of this.carrello()){
            totale += rigaCarrello.prezzo * rigaCarrello.unita;
        }
    });
}
