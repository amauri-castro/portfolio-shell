import { Component, signal } from '@angular/core';
import { Hero } from "./sections/hero/hero";
import { Header } from "./components/header/header";
import { Projects } from "./sections/projects/projects";
import { Footer } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Hero, Header, Projects, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  
  protected readonly title = signal('portfolio-shell');
}
