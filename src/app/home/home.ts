import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  name = 'Priya Jantwal';

  role = 'Angular Developer';

  description =
    'Passionate about building modern, responsive and beautiful web applications using Angular, HTML, CSS and TypeScript.';

  isAvailable = true;

  hireMe() {
    alert('Thank you for visiting my portfolio!');
  }

}