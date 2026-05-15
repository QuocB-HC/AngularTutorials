import { Component } from '@angular/core';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  users = [
    { id: 1, name: 'Phạm Đăng An' },
    { id: 2, name: 'Trần Thị Bảo' },
    { id: 3, name: 'Lê Đăng Minh' },
  ];
}
