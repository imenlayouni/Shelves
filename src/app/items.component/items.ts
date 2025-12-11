import { Component, OnInit } from '@angular/core';
import { Item } from '../models/item.model';
import { CommonModule } from '@angular/common';
import { ItemsService } from '../services/item.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './items.html',
  styleUrls: ['./items.css']
    
})
export class ItemsComponent implements OnInit {

  items: Item[] = [];

  constructor(
    private itemsService: ItemsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.itemsService.getAll().subscribe(data => {
      this.items = data;
    });
  }

  addItem(): void {
    this.router.navigate(['/add-item']);
  }

  editItem(id: number | string | undefined): void {
    if (id !== undefined && id !== null) {
      this.router.navigate(['/edit-item', id]);
    }
  }

  deleteItem(id: number | string | undefined): void {
    if (id === undefined || id === null) return;
    if (confirm('are you sure you want to delete this item?')) {
      this.itemsService.delete(id).subscribe(
        () => {
          alert('Item deleted successfully');
          this.loadItems();
        },
        (error) => {
          console.error('Error while deleting item', error);
          alert('Error while deleting item');
        }
      );
    }
  }
}
