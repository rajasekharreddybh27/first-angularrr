import { Routes,RouterModule,ROUTES } from '@angular/router';
import { Heroes } from './heroes/heroes';
import { HeroDetail } from './hero-detail/hero-detail';
import { Dashboard } from './dashboard/dashboard';
import { NgModule } from '@angular/core';
import { App } from './app';


export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'detail/:id', component: HeroDetail },
  { path: 'Heroes', component: Heroes }
];

