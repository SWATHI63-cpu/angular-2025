import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // ✅ Import FormsModule

@Component({
  selector: 'app-login',
  standalone: true,             // ✅ standalone component
  imports: [FormsModule],       // ✅ add FormsModule here
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  onLogin() {   // ✅ match name with HTML form
    console.log('Email:', this.email, 'Password:', this.password);
  }
}
