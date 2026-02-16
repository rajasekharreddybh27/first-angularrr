import { Component, Input } from '@angular/core';
import { Hero } from '../heroes/hero';
import { FormsModule } from '@angular/forms';
import { NgIf, UpperCasePipe } from '@angular/common';
import { HeroService } from '../hero-service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-detail',
  standalone: true,
  imports: [FormsModule, UpperCasePipe, NgIf, RouterLink,],
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css',
})
export class HeroDetail {
   
   @Input() hero: any;


  constructor(
    private route: ActivatedRoute,
    private heroService: HeroService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getHero();
  }

  // getHero(): void {
  //   const id = Number(this.route.snapshot.paramMap.get('id'));
  //   this.heroService.getHero(id).subscribe(
  //     (data) => {
  //     this.hero = data;
  //   });
  // }
  getHero(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getHeroes().subscribe(heroes => {
      this.hero = heroes.find(h => h.id === id);
    });
  }

  goBack(): void {
    this.location.back();
  }
}