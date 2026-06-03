import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Rxjs } from './components/rxjs/rxjs';
import { Operators } from './components/operators/operators';
import { ForkJoin } from './components/fork-join/fork-join';
import { SwitchMap } from './components/switch-map/switch-map';
import { Form } from './components/form/form';
import { Restapi } from './components/restapi/restapi';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Rxjs, Operators, ForkJoin, SwitchMap, Form, Restapi, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('angular-app');
}
