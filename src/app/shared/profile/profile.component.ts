import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {
  user: any = {};

  constructor(private router: Router, private toastr: ToastrService) {}

  ngOnInit(): void {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      this.user = JSON.parse(loggedInUser);
    }
  }

  updateProfile() {
    // Update user data in localStorage (mocking DB update)
    localStorage.setItem('loggedInUser', JSON.stringify(this.user));
    this.toastr.success('Profile updated successfully!', 'Success');
  }

  viewOrderDetails(order: any) {
    this.router.navigate(['/orders', order.id]);
  }

  logout() {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
    this.toastr.info('Logged out successfully');
  }
}
