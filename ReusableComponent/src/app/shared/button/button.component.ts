import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: false,
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() label: string = '';
  @Input() color: string = '';
  @Output() clicked = new EventEmitter<void>(); // Sự kiện output

  handleClick() {
    this.clicked.emit(); // Phát sự kiện khi click
  }
}
