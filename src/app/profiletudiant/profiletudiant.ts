import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profiletudiant',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './profiletudiant.html'
})
export class Profiletudiant {

  studentId: string | null = null;

  students = [
    { id: 1, name: 'Paul' },
    { id: 2, name: 'Marie' },
    { id: 3, name: 'Jean' }
  ];

  student: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.studentId = this.route.snapshot.paramMap.get('id');

    this.student = this.students.find(
      s => s.id === Number(this.studentId)
    );
  }
}