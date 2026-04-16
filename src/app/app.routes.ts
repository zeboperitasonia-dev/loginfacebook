import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Component } from '@angular/core';
import { Etudiant } from './etudiant/etudiant';
import { Profiletudiant } from './profiletudiant/profiletudiant';
import { Courses } from './courses/courses';
import { Coursesdetail } from './coursesdetail/coursesdetail';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
{ path: '', component: Accueil, title: "page d'accueil" },
{ path: 'etudiant', component: Etudiant, title: 'Étudiant' },
{path:'students/:id', component: Profiletudiant, title: "profil des etudiants"},
{path:'courses',component: Courses,title: 'Liste des cours'},
 { path: 'courses/:id', component: Coursesdetail, title: 'Détail du cours'},
{ path: '**', component: Notfound, title: '404' }
];
