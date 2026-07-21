import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  portfolio = {
    email: 'priyajantwal540@gmail.com',
    phone: '+91 7078586268',
    location: 'India'
  };

  name = '';
  email = '';
  message = '';

  sendMessage() {

    if (this.name && this.email && this.message) {

      alert(`Thank you, ${this.name}! Your message has been sent.`);

      this.name = '';
      this.email = '';
      this.message = '';

    } else {

      alert('Please fill all the fields.');

    }

  }

}