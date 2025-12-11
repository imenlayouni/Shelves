import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Item } from '../models/item.model';
import { ItemsService } from '../services/item.service';
import { ShelfService } from '../services/shelf.service';
import { shelf } from '../models/shelf.model';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-item.html',
  styleUrls: ['./edit-item.css']
})
export class EditItemComponent implements OnInit {
  item: Item = {
    name: '',
    qt: 0,
    category: '',
    expDate: new Date(),
    shelfId: 1
  };

  shelves: shelf[] = [];
  itemId: string = '';

  constructor(
    private itemsService: ItemsService,
    private shelfService: ShelfService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.itemId = this.route.snapshot.paramMap.get('id')!;
    this.loadShelves();
    this.loadItem();
  }

  loadShelves(): void {
    this.shelfService.getAll().subscribe(data => {
      this.shelves = data;
    });
  }

  loadItem(): void {
    this.itemsService.getById(this.itemId).subscribe(
      (data) => {
        this.item = data;
      },
      (error) => {
        console.error('Erreur lors du chargement:', error);
        alert('Erreur lors du chargement de l\'item');
        this.router.navigate(['/items']);
      }
    );
  }

  onFileSelected(event: any): void {
    const file: File | undefined = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.item.image = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  saveItem(): void {
    if (!this.item.name || !this.item.category || this.item.qt <= 0) {
      alert('Veuillez remplir tous les champs correctement');
      return;
    }
    if (typeof this.item.expDate === 'string') {
      this.item.expDate = new Date(this.item.expDate);
    }
    this.itemsService.update(this.itemId, this.item).subscribe(
      () => {
        this.router.navigate(['/items']);
      },
      (error) => {
        console.error('Erreur lors de la modification:', error);
        alert('Erreur lors de la modification de l\'item');
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/items']);
  }
}
