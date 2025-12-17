import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  mouseForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.mouseForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit(){
    if (this.mouseForm.valid) {
     
      console.log('Form Data:', this.mouseForm.value);
      alert('Message sent successfully!');
      this.mouseForm.reset();
    }
  }
}
