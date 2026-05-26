import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = "angular app";
  isAdmin = "true";
  count = 5;
  price = 199.99;
  isLogin = "true";

  getUser(){
    return "monika";
  }

  //InterPolation with signals
  title = signal("angular signals");
}
