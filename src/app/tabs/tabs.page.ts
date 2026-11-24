import { Component } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { moonOutline, bookOutline, imagesOutline } from 'ionicons/icons';
@Component({
  selector: 'app-tabs', standalone: true,
  templateUrl: 'tabs.page.html', styleUrl: 'tabs.page.scss',
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class TabsPage {
  constructor() { addIcons({ moonOutline, bookOutline, imagesOutline }); }
}
