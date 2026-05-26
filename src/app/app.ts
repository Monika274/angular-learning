import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Clickevents } from './clickevents/clickevents';

@Component({
  selector: 'app-root',
  imports: [Clickevents],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');

  count = 0;
  handleClick(){
    console.log("Button clicked",this.count);
    this.hello();
  }

  hello(){
    console.log("hello monika!")
  }
}
