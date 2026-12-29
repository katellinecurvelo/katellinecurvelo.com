import { Routes } from '@angular/router';
import { LivroComponent } from './pages/livro/livro.component';
import { LinkedinComponent } from './pages/linkedin/linkedin.component';
import { LinksComponent } from './pages/links/links.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'links',
    pathMatch: 'full'
  },
  {
    path: 'livro-projetos',
    component: LivroComponent,
  },
  {
    path: 'consultoria-linkedin',
    component: LinkedinComponent
  },
  {
    path: 'links',
    component: LinksComponent
  },
  {
    path: '**',
    redirectTo: 'links',
  },
];
