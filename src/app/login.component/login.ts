import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.auth.isLoggedIn) {
      this.router.navigate(['/shelves']);
    }
  }

  submit(): void {
    this.error = '';
    this.loading = true;
    this.auth.login(this.username, this.password).subscribe(
      (ok) => {
        this.loading = false;
        if (ok) {
          this.router.navigate(['/shelves']);
        } else {
          this.error = 'Username incorrect or password incorrect';
        }
      },
      (err) => {
        console.error('Login error', err);
        this.loading = false;
        this.error = 'Error during login process';
      }
    );
  }
}
