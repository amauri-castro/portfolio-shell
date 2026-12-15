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
        'Desenvolvi este site em Angular para apresentar meus projetos. A pré-renderização gera o HTML durante o build, e o Cloudflare Pages entrega a página com o conteúdo pronto para leitura.',
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Cloudflare Pages'],
      repositoryUrl: 'https://github.com/amauri-castro/portfolio-shell',
      demoUrl: 'https://amauricastro.dev.br/',
    },
    {
      id: 'estacao-meteorologica',
      title: 'Estação Meteorológica',
      status: 'Em desenvolvimento',
      description:
        'Estou desenvolvendo uma estação com ESP32 para coletar dados meteorológicos. Uma API em Spring Boot vai registrar as medições no PostgreSQL para consulta em um painel Angular.',
      technologies: ['ESP32', 'Java', 'Spring Boot', 'PostgreSQL', 'Angular'],
      repositoryUrl: 'https://github.com/amauri-castro/estacao-meteorologica',
    },
  ];
}
