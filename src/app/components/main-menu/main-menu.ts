import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from 'firebase/auth';


@Component({
  selector: 'app-main-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './main-menu.html',
  styleUrl: './main-menu.scss',
})
export class ComponentMainMenu {

  @Input() itemsCard: number | string = 0;
  @Input() currentUser: User | null = null;

  @Output() showClicked = new EventEmitter<void>();
  @Output() resetClicked = new EventEmitter<void>();
  @Output() showCardClicked = new EventEmitter<void>();
  @Output() logoutClicked = new EventEmitter<void>();

}
