import { Component } from '@angular/core';
import { ComponentUserTable } from '../../components/user-table/user-table';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ComponentUserTable],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent {

}
