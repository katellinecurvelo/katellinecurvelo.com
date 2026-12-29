import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-links',
  standalone: true,
  imports: [],
  templateUrl: './links.component.html',
  styleUrl: './links.component.css',
})
export class LinksComponent {
  anoAtual!: string;

  constructor(@Inject(PLATFORM_ID) private platformId: any, private meta: Meta) {
    this.anoAtual = new Date().getFullYear().toString();
    this.setMetaTags();
    this.updateFavicon('/favico.ico');
  }

  setMetaTags() {
    this.meta.updateTag({ name: 'description', content: 'Acesse meus principais links - Katelline Curvelo' });
    this.meta.updateTag({ name: 'author', content: 'Katelline Curvelo' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    // Meta Open Graph
    this.meta.updateTag({ property: 'og:title', content: 'Katelline Curvelo' });
    this.meta.updateTag({ property: 'description', content: 'Acesse meus principais links - Katelline Curvelo' });
    this.meta.updateTag({ property: 'og:description', content: 'Acesse meus principais links - Katelline Curvelo' });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.katellinecurvelo.com/assets/images/links/banner-img-og.png' });
    this.meta.updateTag({ property: 'og:url', content: 'https://katellinecurvelo.com/links' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({property: 'keywords', content: 'katelline curvelo, links, principais links, acesso, katelline curvelo links, acesso a links, principais links katelline curvelo' });
    this.meta.updateTag({ rel: 'canonical', href: 'https://katellinecurvelo.com/links' });

  }

  updateFavicon(faviconUrl: string) {
    if (isPlatformBrowser(this.platformId)) {
      let link: HTMLLinkElement =
        document.querySelector("link[rel*='icon']") ||
        document.createElement('link');
      link.type = 'image/x-icon';
      link.rel = 'shortcut icon';
      link.href = faviconUrl;

      // Se for um novo elemento, adicionamos ao <head>
      if (!document.querySelector("link[rel*='icon']")) {
        document.head.appendChild(link);
      }
    }
  }
}
