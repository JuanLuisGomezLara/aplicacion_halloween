import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonContent } from '@ionic/angular/standalone';
import { MonsterCardComponent } from 'halloween-ui';
@Component({
  selector: 'app-tab1', standalone: true,
  templateUrl: 'tab1.page.html', styleUrl: 'tab1.page.scss',
  imports: [IonHeader, IonToolbar, IonContent, MonsterCardComponent],
})
export class Tab1Page {
  constructor(private router: Router) {}
  // La tarjeta emite un aviso; es la página la que decide navegar.
  verHistoria(): void { void this.router.navigateByUrl('/tabs/tab2'); }
}
