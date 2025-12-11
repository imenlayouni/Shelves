import { Component } from '@angular/core';
import { shelf } from '../models/shelf.model';
import { ShelfService } from '../services/shelf.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shelves',
  imports: [CommonModule],
  templateUrl: './shelves.html',
  styleUrl: './shelves.css',
  standalone: true
})
export class Shelves {
  shelves : shelf[]=[];
  constructor(private ShelfService: ShelfService) {}
  ngOnInit(): void {
    this.ShelfService.getAll().subscribe(data => {
      this.shelves = data;
    });
}}
