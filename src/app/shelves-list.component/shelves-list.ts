import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { shelf } from '../models/shelf.model';
import { ShelfService } from '../services/shelf.service';

@Component({
  selector: 'app-shelves-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shelves-list.html',
  styleUrls: ['./shelves-list.css']
})
export class ShelvesListComponent implements OnInit {
  shelves: shelf[] = [];

  constructor(
    private shelfService: ShelfService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadShelves();
  }

  loadShelves(): void {
    this.shelfService.getAll().subscribe(data => {
      this.shelves = data;
    });
  }

  addShelf(): void {
    this.router.navigate(['/add-shelf']);
  }

  viewItems(shelfId: number | string | undefined): void {
    if (shelfId === undefined || shelfId === null) return;
    this.router.navigate(['/shelf', shelfId, 'items']);
  }

  deleteShelf(id: number | string | undefined): void {
    if (id === undefined || id === null) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer cette étagère?')) {
      this.shelfService.delete(id).subscribe(
        () => {
          alert('Étagère supprimée avec succès');
          this.loadShelves();
        },
        (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression de l\'étagère');
        }
      );
    }
  }
}
