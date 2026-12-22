import { Component } from '@angular/core';

interface Project {
  id: string;
  title: string;
  status: 'Publicado' | 'Em desenvolvimento';
  description: string;
  technologies: readonly string[];
  repositoryUrl: string;
  demoUrl?: string;
  image?: { src: string; alt: string };
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects: readonly Project[] = [
    {
      id: 'portfolio-shell',
      image: {
        src: '/projects/portfolio.webp',
        alt: 'Página inicial do portfólio de Amauri Castro em tema escuro',
      },
      title: 'Portfólio pessoal',
      status: 'Publicado',
      description:
        'Desenvolvi e publiquei este portfólio com Angular, TypeScript e SCSS. Configurei a pré-renderização para entregar o conteúdo em HTML estático e a hospedagem no Cloudflare Pages.',
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Cloudflare Pages'],
      repositoryUrl: 'https://github.com/amauri-castro/portfolio-shell',
      demoUrl: 'https://amauricastro.dev.br/',
    },
    {
      id: 'estacao-meteorologica',
      title: 'Estação Meteorológica',
      status: 'Em desenvolvimento',
      description:
        'Estou desenvolvendo uma estação meteorológica com ESP32 para coletar dados ambientais. O projeto prevê uma API REST em Spring Boot, armazenamento em PostgreSQL e um painel em Angular para acompanhar as medições.',
      technologies: ['ESP32', 'Java', 'Spring Boot', 'PostgreSQL', 'Angular'],
      repositoryUrl: 'https://github.com/amauri-castro/estacao-meteorologica',
    },
  ];
}
