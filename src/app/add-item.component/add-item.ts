import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Item } from '../models/item.model';
import { ItemsService } from '../services/item.service';
import { ShelfService } from '../services/shelf.service';
import { shelf } from '../models/shelf.model';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-item.html',
  styleUrls: ['./add-item.css']
})
export class AddItemComponent implements OnInit {
  newItem: Item = {
    name: '',
    qt: 0,
    category: '',
    expDate: new Date(),
    shelfId: 1
  };

  shelves: shelf[] = [];

  constructor(
    private itemsService: ItemsService,
    private shelfService: ShelfService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadShelves();
  }

  loadShelves(): void {
    this.shelfService.getAll().subscribe(data => {
      this.shelves = data;
      if (this.shelves.length > 0) {
        this.newItem.shelfId = typeof this.shelves[0].id === 'number' ? this.shelves[0].id : 1;
      }
    });
  }

  onFileSelected(event: any): void {
    const file: File | undefined = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.newItem.image = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  saveItem(): void {
    if (!this.newItem.name || !this.newItem.category || this.newItem.qt <= 0) {
      alert('Veuillez remplir tous les champs correctement');
      return;
    }
    if (typeof this.newItem.expDate === 'string') {
      this.newItem.expDate = new Date(this.newItem.expDate);
    }
    this.itemsService.add(this.newItem).subscribe(
      () => {
        this.router.navigate(['/items']);
      },
      (error) => {
        console.error('Error while adding item', error);
        alert('Error while adding item');
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/items']);
  }
}
