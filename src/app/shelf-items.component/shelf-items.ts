import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { Item } from '../models/item.model';
import { ItemsService } from '../services/item.service';
import { ShelfService } from '../services/shelf.service';
import { shelf } from '../models/shelf.model';

@Component({
  selector: 'app-shelf-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shelf-items.html',
  styleUrls: ['./shelf-items.css']
})
export class ShelfItemsComponent implements OnInit {
  items: Item[] = [];
  shelf: shelf | null = null;
  shelfId: string = '';

  constructor(
    private itemsService: ItemsService,
    private shelfService: ShelfService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.shelfId = this.route.snapshot.paramMap.get('id')!;
    this.loadShelf();
    this.loadItems();
  }

  loadShelf(): void {
    this.shelfService.getById(this.shelfId).subscribe(
      (data) => {
        this.shelf = data;
      },
      (error) => {
        console.error('Error while loading shelves:', error);
        this.router.navigate(['/shelves']);
      }
    );
  }

  loadItems(): void {
    this.itemsService.getAll().subscribe(data => {
      this.items = data.filter(item => String(item.shelfId) === String(this.shelfId));
    });
  }

  goBack(): void {
    this.router.navigate(['/shelves']);
  }

  deleteItem(id: number | string | undefined): void {
    if (id === undefined || id === null) return;
    if (confirm('Are you sure you want to delete this item?')) {
      this.itemsService.delete(id).subscribe(
        () => {
          this.loadItems();
        },
        (error) => {
          console.error('Error during delete', error);
          alert('Error during delete');
        }
      );
    }
  }
}
