import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { shelf } from '../models/shelf.model';
import { ShelfService } from '../services/shelf.service';

@Component({
  selector: 'app-add-shelf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-shelf.html',
  styleUrls: ['./add-shelf.css']
})
export class AddShelfComponent {
  newShelf: shelf = {
    name: ''
  };

  constructor(
    private shelfService: ShelfService,
    private router: Router
  ) {}

  saveShelf(): void {
    if (!this.newShelf.name || this.newShelf.name.trim() === '') {
      alert('Veuillez entrer un nom pour l\'étagère');
      return;
    }

    this.shelfService.add(this.newShelf).subscribe(
      () => {

        this.router.navigate(['/shelves']);
      },
      (error) => {
        console.error('Erreur lors de l\'ajout:', error);
        alert('Erreur lors de l\'ajout de l\'étagère');
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/shelves']);
  }
}
