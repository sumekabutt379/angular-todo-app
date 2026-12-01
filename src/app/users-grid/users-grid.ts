import { Component, inject, signal } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';
import { UsersApi, ApiUser } from '../users-api';

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-users-grid',
  imports: [AgGridAngular],
  templateUrl: './users-grid.html',
  styleUrl: './users-grid.css',
})
export class UsersGrid {
  private usersApi = inject(UsersApi);

  defaultColDef: ColDef = {
    filter: true,
    flex: 1,
    sortable: true,
    floatingFilter: true,
  };

  columnDefs: ColDef[] = [
    { field: 'id' },
    { field: 'name' },
    { field: 'email' },
  ];

  rowData = signal<ApiUser[]>([]);

  constructor() {
    this.usersApi.getUsers().subscribe((users) => {
      this.rowData.set(users);
    });
  }
}