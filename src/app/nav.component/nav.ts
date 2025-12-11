import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink,NgIf],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class NavComponent {
  constructor(public auth: AuthService, private router: Router) {}

  logout(): void {
    if (confirm('Are you sure to logout?')) {
      this.auth.logout();
    }
  }
}
