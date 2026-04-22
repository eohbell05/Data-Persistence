import { Component, OnInit } from '@angular/core'; // Angular component + lifecycle hook
import { Router } from '@angular/router'; // used to navigate to StatusPage
import { Storage } from '@ionic/storage-angular'; // persistent key-value storage service

@Component({
  selector: 'app-home', // custom HTML element name for this component
  templateUrl: 'home.page.html', // linked template file
  styleUrls: ['home.page.scss'], // linked stylesheet
  standalone: false, // uses NgModule-based approach, not standalone
})
export class HomePage implements OnInit {

  currentStatus: string = ''; // holds the status loaded from storage

  constructor(
    private router: Router, // inject router for navigation
    private storage: Storage // inject Ionic Storage service
  ) {}

  async ngOnInit() {
    await this.storage.create(); // initialise the storage database on page load
    this.currentStatus = await this.storage.get('userStatus') || ''; // load saved status; default to empty string
  }

  // called every time the page becomes active (e.g. after returning from StatusPage)
  async ionViewWillEnter() {
    this.currentStatus = await this.storage.get('userStatus') || ''; // re-read storage so display stays in sync
  }

  // navigates forward to the status selection page
  openStatusPage() {
    this.router.navigateByUrl('/status'); // push StatusPage onto the navigation stack
  }
}
