import { Component } from '@angular/core';

@Component({
  selector: 'app-list-tasks',
  standalone: true,
  imports: [],
  templateUrl: './list-tasks.html',
  styleUrl: './list-tasks.scss',
})
export class ListTasksComponent {

  tasks: string[] = [
    'Comprar leche',
    'Llevar el coche al taller',
    'Estudiar Angular',
    'Hacer ejercicio',
    'Leer un libro'
  ];

  task: string = '';

  addTask(newTask: string): void {
    if(newTask) {
      this.tasks.push(newTask);
    }
  }
}
