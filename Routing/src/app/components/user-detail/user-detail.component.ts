import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css'
})
export class UserDetailComponent {
  userId: string | null = '';
  users = [
    { id: 1, name: 'Phạm Đăng An', email: 'anchymbe@gmail.com' },
    { id: 2, name: 'Trần Thị B', email: 'bao@gmail.com' },
    { id: 3, name: 'Lê Đăng Minh', email: 'miminh@gmail.com' }
  ];
  user: any;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    this.user = this.users.find(u => u.id.toString() === this.userId);
  }

  goBack() {
    this.router.navigate(['/users']); // Quay về danh sách user
  }
}
