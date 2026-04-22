import { Component, OnInit } from '@angular/core'; // Angular component + lifecycle hook
import { Router } from '@angular/router'; // used to navigate back to home after saving
import { Storage } from '@ionic/storage-angular'; // persistent key-value storage service

@Component({
  selector: 'app-status', // HTML element tag for this component
  templateUrl: './status.page.html', // linked HTML template
  styleUrls: ['./status.page.scss'], // linked stylesheet
  standalone: false, // uses NgModule-based approach
})
export class StatusPage implements OnInit {

  selectedStatus: string = ''; // tracks which radio button the user has selected

  constructor(
    private router: Router, // inject router to navigate back after save
    private storage: Storage // inject Ionic Storage to persist the status
  ) {}

  async ngOnInit() {
    await this.storage.create(); // ensure storage is ready before reading
    this.selectedStatus = await this.storage.get('userStatus') || ''; // pre-select the previously saved status
  }

  // saves the selected status to persistent storage then returns to home
  async saveStatus() {
    await this.storage.set('userStatus', this.selectedStatus); // write status to IndexedDB/localStorage
    this.router.navigateByUrl('/home', { replaceUrl: true }); // pop this page and go back to home
  }
}
