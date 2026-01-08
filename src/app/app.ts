import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentHeader } from './components/header/header';
import { ComponentFooter } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ComponentHeader, ComponentFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-modern');
}
