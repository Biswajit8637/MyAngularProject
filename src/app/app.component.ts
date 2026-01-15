import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserDataComponent } from './user-data/user-data.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,UserDataComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angularclass_2025';
}
