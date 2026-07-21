import { Component,signal } from '@angular/core';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home, About, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('portfolio');
}
