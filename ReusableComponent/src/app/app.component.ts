import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'reusable-component';
  isModalOpen = false;

  onButtonClick() {
    console.log('Button clicked !');
  }
}
