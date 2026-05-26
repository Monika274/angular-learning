import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  title = "login page ";
  imageUrl = 'https://tse1.mm.bing.net/th/id/OIP.2S85-Mu-WTEWhfMvvz-O3QHaE8?w=1024&h=683&rs=1&pid=ImgDetMain&o=7&rm=3';
  isDisabled = "true";

  userName = "Monika";
  bgColor = "blue";

  //property binding with Signal
  count = signal(0);
}
