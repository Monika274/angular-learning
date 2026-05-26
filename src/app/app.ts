import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { Events } from './events/events';

@Component({
  selector: 'app-root',
  imports: [Login, Events],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}
