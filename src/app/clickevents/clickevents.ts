import { Component } from '@angular/core';

@Component({
  selector: 'app-clickevents',
  imports: [],
  templateUrl: './clickevents.html',
  styleUrl: './clickevents.css',
})
export class Clickevents {
  //click event
  handleEvents(){
    console.log('button clicked');
  }

//Input event
  onTyping(event:any){
    console.log("typed:",event.target.value);
  }

  //Key Up event
  onKeyUp(event:any){
    console.log("key up event",event.key)
  }

  //mouse event
  onHover(){
    console.log('hover event')
  }

  onLeave(){
    console.log('leave event')
  }

  onBlur(){
    console.log('Blur event');
  }

  onFocus(){
    console.log('event focus');
  }
}
