import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profiletudiant } from './profiletudiant';

describe('Profiletudiant', () => {
  let component: Profiletudiant;
  let fixture: ComponentFixture<Profiletudiant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profiletudiant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Profiletudiant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
