import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-cardio',
  templateUrl: './cardio.component.html',
  styleUrls: ['./cardio.component.css']
})
export class CardioComponent {
    registerForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],
      goal: ['', Validators.required]
    });
  }

  submitForm() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    console.log(this.registerForm.value);
    alert('Registration Successful 💪');
    this.registerForm.reset();
  }

 cards = [
    {
      title: 'Strength Training',
      description: 'Build muscle with advanced equipment and expert guidance.',
      image: 'assets/images/gym1.jpg'
    },
    {
      title: 'Cardio Zone',
      description: 'Improve stamina with modern cardio machines.',
      image: 'assets/images/gym2.jpg'
    },
    {
      title: 'Personal Trainers',
      description: 'Work with certified trainers for faster results.',
      image: 'assets/images/gym3.jpg'
    }
  ];
  
}
