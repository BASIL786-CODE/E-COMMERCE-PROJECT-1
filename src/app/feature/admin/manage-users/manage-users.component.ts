import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../../core/services/userservice.service';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
 
})
export class ManageUsersComponent implements OnInit {
  users: any[] = [];
  loading = false;

  constructor(
    private userService: UserService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (res) => {
        this.users = res;
        this.loading = false;
      },
      error: () => {
        this.toastr.error('Failed to load users');
        this.loading = false;
      }
    });
  }

  toggleBlock(user: any) {
    // Add isBlocked property if it doesn't exist
    const updatedUser = { ...user, isBlocked: !user.isBlocked };

    this.userService.updateUser(user.id, updatedUser).subscribe({
      next: () => {
        user.isBlocked = !user.isBlocked;
        this.toastr.success(
          user.isBlocked ? 'User blocked successfully' : 'User unblocked successfully'
        );
      },
      error: () => this.toastr.error('Action failed')
    });
  }
}
