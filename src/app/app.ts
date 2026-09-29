import { Component } from '@angular/core';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Projects, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
