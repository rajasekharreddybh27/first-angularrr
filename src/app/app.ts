import { Component, NgModule, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Messages } from './messages/messages';
import { Dashboard } from './dashboard/dashboard';
import { HeroDetail } from './hero-detail/hero-detail';
import { Heroes } from './heroes/heroes';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule,RouterLink,RouterOutlet,Messages],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
title = "TOUR OF HEROES"




}