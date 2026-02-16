
import { Component } from '@angular/core';
import { NgFor, NgIf, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroDetail } from '../hero-detail/hero-detail';
import { RouterLink } from '@angular/router';
import { HeroService } from '../hero-service';
import { MessagesService } from '../messages-service';
import { Hero } from './hero';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [NgFor, FormsModule, HeroDetail, RouterLink],
  providers: [HeroService, MessagesService],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
})
export class Heroes {
  selectedHero?: Hero;
  heroes: Hero[] = [];

  constructor(private heroService: HeroService) {}

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes().subscribe(h => this.heroes = h);
  }



}

