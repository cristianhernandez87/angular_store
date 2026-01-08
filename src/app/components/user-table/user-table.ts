import { Component } from '@angular/core';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss',
})
export class ComponentUserTable {
  userTableName = 'Andres';
  userTableEmail = 'email@email.com';
  
}
