import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-gym',
  templateUrl: './gym.component.html',
  styleUrls: ['./gym.component.css']
})
export class GymComponent implements OnInit {

  joinForm!: FormGroup;

  features = [
    {
      title: 'Strength Training',
      desc: 'Build muscle with advanced equipment and expert guidance.',
      image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e'
    },
    {
      title: 'Cardio Zone',
      desc: 'High energy cardio workouts to burn fat effectively.',
      image: 'https://media.istockphoto.com/id/1097297400/photo/cardio-zone-in-modern-gym.jpg?s=612x612&w=is&k=20&c=joNJBoZIpYiyMERhib9-ZzD9iEpGHbx7DItWdk-y4g8='
    },
    {
      title: 'Yoga Classes',
      desc: 'Improve flexibility, balance, and mental peace.',
      image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3'
    },
    {
      title: 'Personal Training',
      desc: 'One-on-one coaching for faster and safer results.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'
    }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.joinForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]]
    });
  }

  joinGym() {
    if (this.joinForm.invalid) {
      this.joinForm.markAllAsTouched();
      return;
    }

    console.log(this.joinForm.value);
    alert('Welcome to GymGearPro 💪');
    this.joinForm.reset();
  }
}
