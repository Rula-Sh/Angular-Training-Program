import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-t2-data-binding',
  imports: [FormsModule],
  templateUrl: './t2-data-binding.html',
  styleUrl: './t2-data-binding.scss',
})
export class T2DataBinding {
  // ------------------------------------ One-Way Data Binding ------------------------------------

  counter = 0;
  wasIncremented: string = 'No';
  isDisabled: boolean = true;
  bgColor = 'green';
  fontWeight = 'normal';
  imageUrl = 'https://images.seeklogo.com/logo-png/27/1/angular-logo-png_seeklogo-272812.png'; // type inference
  buttonLabel: string = 'Download File';
  downloadUrl: string = 'files/guide.pdf';

  incrementByOne(): void {
    this.counter++;
    this.wasIncremented = 'Yes';
  }
  changeBgColor() {
    this.bgColor = 'purple';
  }
  changeWeight() {
    this.fontWeight = 'bold';
  }

  // ------------------------------------ Two-Way Data Binding ------------------------------------

  /* ----------- Property + Event ------------ */
  // This is a two-way data binding because i am using both property and event binding in the html file,

  userInput = '';
  printInput(e: Event) {
    this.userInput = (e.target as HTMLInputElement).value;
  }

  /* -------------- [(ngModel)] -------------- */
  // Q: Create a simple Facebook status update, where you type in your status and it will reflect on page. Once you click on Post, the text you typed is now displayed as your latest post.
  status: string = '';
  postStatus() {
    alert(`Posted: ${this.status}`);
    this.status = '';
  }

  // Q: Implement a Login Form Using Two-Way Binding
  username = '';
  password = '';
  loginMessage = '';
  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.loginMessage = 'Login Successful ✅';
    } else {
      this.loginMessage = 'Invalid Username or Password ❌';
    }
  }
}
