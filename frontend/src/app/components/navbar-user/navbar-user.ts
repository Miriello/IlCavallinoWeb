import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AutenticazioneService } from '../../services/autenticazione';
import { CarrelloService } from '../../services/carrello';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar-user',
  styleUrl: './navbar-user.css',
  templateUrl: './navbar-user.html',
})
export class NavbarUser {
  private autenticazioneService = inject(AutenticazioneService);
  private router = inject(Router)
  readonly carrelloService = inject(CarrelloService);

  logout(): void {
    this.carrelloService.resettaCarrello();
    localStorage.removeItem('sessione');
    this.autenticazioneService.logout();
    this.router.navigate(['/homepage']);
  }
  ngOnInit():void{
    this.carrelloService.getCarrello().subscribe({
      next:(risposta) => {
        this.carrelloService.aggiornaCarrello(risposta);
      },
      error: () => {
        console.log("Errore nel caricamento del carrello");
      }
    })
  }
}
