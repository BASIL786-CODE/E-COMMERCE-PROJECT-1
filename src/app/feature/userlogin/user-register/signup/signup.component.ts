import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
 
})
export class SignupComponent {
signupForm:FormGroup;
loading=false;
constructor(private auth: AuthService, private router: Router,private toastr:ToastrService) {
    this.signupForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });
  }
  onSubmit() {
    if (this.signupForm.invalid) return;

    this.loading = true;
    this.auth.signup(this.signupForm.value).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login']);
      },
      error: () => {
        this.loading = false;
        this.toastr.error('signup failed try again', 'Signup Failed');
      }
    });
  }
}

