import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [NgFor, RouterLink], // ✅ TRÈS IMPORTANT
  templateUrl: './courses.html'
})
export class Courses {

  courses = [
    { id: 101, title: 'Maths' },
    { id: 102, title: 'Informatique' },
    { id: 103, title: 'Physique' }
  ];

}