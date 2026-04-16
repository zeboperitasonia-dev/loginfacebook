import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-etudiant',
  standalone: true,
  imports: [RouterLink, NgFor], // ✅ AJOUT ICI
  templateUrl: './etudiant.html'
})
export class Etudiant {

  students = [
    { id: 1, name: 'Paul' },
    { id: 2, name: 'Marie' },
    { id: 3, name: 'Jean' }
  ];

}