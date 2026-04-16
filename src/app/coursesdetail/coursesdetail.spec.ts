import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-coursesdetail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './coursesdetail.html'
})
export class Coursesdetail {

  courseId: string | null = null;

  courses = [
    { id: 101, title: 'Maths' },
    { id: 102, title: 'Informatique' },
    { id: 103, title: 'Physique' }
  ];

  course: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.courseId = this.route.snapshot.paramMap.get('id');

    this.course = this.courses.find(
      c => c.id == this.courseId
    );
  }
}