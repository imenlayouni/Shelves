import { Routes } from '@angular/router';
import { ItemsComponent } from './items.component/items';
import { AddItemComponent } from './add-item.component/add-item';
import { EditItemComponent } from './edit-item.component/edit-item';
import { ShelvesListComponent } from './shelves-list.component/shelves-list';
import { ShelfItemsComponent } from './shelf-items.component/shelf-items';
import { AddShelfComponent } from './add-shelf.component/add-shelf';
import { LoginComponent } from './login.component/login';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  { path: 'shelves', component: ShelvesListComponent, canActivate: [AuthGuard] },
  { path: 'add-shelf', component: AddShelfComponent, canActivate: [AuthGuard] },
  { path: 'shelf/:id/items', component: ShelfItemsComponent, canActivate: [AuthGuard] },
  { path: 'items', component: ItemsComponent, canActivate: [AuthGuard] },
  { path: 'add-item', component: AddItemComponent, canActivate: [AuthGuard] },
  { path: 'edit-item/:id', component: EditItemComponent, canActivate: [AuthGuard] },
  

  { path: '**', redirectTo: '/login' }
];
