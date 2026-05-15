import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: false,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {
  @Input() title: string = ''; // Tiêu đề động
  @Input() show: boolean = false; // Hiển thị modal
  @Input() content: any; // Thêm thuộc tính content để nhận ng-template

  @Output() close = new EventEmitter<void>(); // Phát sự kiện đóng modal

  handleClose() {
    this.close.emit();
  }
}
