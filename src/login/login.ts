import { Component } from '@angular/core';
import { Form } from "../form/form";
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-login',
  imports: [Form, Footer],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

}
