import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  name = 'Priya Jantwal';

  intro =
    'An aspiring Angular Developer and Cybersecurity enthusiast. I enjoy creating responsive web applications and continuously learning modern technologies.';

  skills = [
    'Angular',
    'TypeScript',
    'HTML',
    'CSS',
    'Node.js',
    'MongoDB'
  ];

  stats = [
    {
      number: '10+',
      title: 'Projects'
    },
    {
      number: '3+',
      title: 'Technologies'
    },
    {
      number: '100%',
      title: 'Passion'
    }
  ];

}