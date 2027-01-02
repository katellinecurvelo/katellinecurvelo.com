import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';


@Component({
  selector: 'app-livro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livro.component.html',
  styleUrl: './livro.component.css',
})
export class LivroComponent {
  public readonly linkCompra =
    'https://www.amazon.com.br/qualquer-projeto-garantir-execu%C3%A7%C3%A3o-Portuguese/dp/B0DXK5BC9N';

  constructor(@Inject(PLATFORM_ID) private platformId: any,private titleService: Title, private meta: Meta) {
    this.titleService.setTitle('Como tirar qualquer projeto do papel');
    this.setMetaTags();
    this.updateFavicon('/assets/images/livro-projeto/favicon.ico');
  }

  setMetaTags() {
    this.meta.updateTag({ name: 'description', content: 'Pare de adiar suas ideias! Com este livro, você aprenderá o passo a passo para planejar, executar e transformar seus projetos em conquistas reais. Dê o primeiro passo rumo ao sucesso!' });
    this.meta.updateTag({ name: 'author', content: 'Katelline Curvelo' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    // Meta Open Graph
    this.meta.updateTag({ property: 'og:title', content: 'Como tirar qualquer projeto do papel' });
    this.meta.updateTag({ property: 'og:url', content: 'https://katellinecurvelo.com/livro-projetos' });
    this.meta.updateTag({ rel: 'canonical', href: 'https://katellinecurvelo.com/livro-projetos' });
    this.meta.updateTag({ property: 'description', content: 'Pare de adiar suas ideias! Com este livro, você aprenderá o passo a passo para planejar, executar e transformar seus projetos em conquistas reais. Dê o primeiro passo rumo ao sucesso!' });
    this.meta.updateTag({ property: 'og:description', content: 'Pare de adiar suas ideias! Com este livro, você aprenderá o passo a passo para planejar, executar e transformar seus projetos em conquistas reais. Dê o primeiro passo rumo ao sucesso!' });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.katellinecurvelo.com/assets/images/livro-projeto/og-image.png' });
    this.meta.updateTag({ property: 'og:url', content: 'https://katellinecurvelo.com/livro-projetos' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({property: 'keywords', content: 'livro, projetos, papel, planejamento, execução, sucesso, conquistas, ideias, adiar, passo a passo, transformar, conquistas reais, primeiro passo, rumo ao sucesso, katelline curvelo' });

  }

    updateFavicon(faviconUrl: string) {
      if (isPlatformBrowser(this.platformId)) {
        let link: HTMLLinkElement = document.querySelector("link[rel*='icon']") || document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'shortcut icon';
        link.href = faviconUrl;
        
        this.loadFacebookPixel();
        
        // Se for um novo elemento, adicionamos ao <head>
        if (!document.querySelector("link[rel*='icon']")) {
          document.head.appendChild(link);
        }
      }
    }

loadFacebookPixel(): void {
  if ((<any>window).fbq) {
    (<any>window).fbq('track', 'PageView');
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  const inlineScript = document.createElement('script');
  inlineScript.text = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1507897986593469');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(inlineScript);
}
}
