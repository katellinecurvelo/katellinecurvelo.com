import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, Inject, PLATFORM_ID } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
// import { MultiLangService } from '../../services/multi-lang.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-linkedin',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, TranslateModule],
  templateUrl: './linkedin.component.html',
  styleUrl: './linkedin.component.css'
})
export class LinkedinComponent {

  // multiLang = inject(MultiLangService);

  // toggleLang(lang: string){
  //   if(this.multiLang.languageSignal() !== lang){
  //     this.multiLang.updateLanguage(lang);
  //     console.log('Language changed to: ', lang);
  //   }
  // }

  constructor(@Inject(PLATFORM_ID) private platformId: any,
    private titleService: Title, private meta: Meta, private translateService: TranslateService,
  ){
    this.titleService.setTitle('Impulsione seu LinkedIn');
    this.setMetaTags();
    this.translateService.use('pt');
    this.translateService.setDefaultLang('pt');
  }

  ngOnInit() {
    this.updateFavicon('/assets/images/linkedin/favico.ico');

    // this.initForm();
  }

  changeLanguage(lang: string) {
    this.translateService.use(lang);
    this.translateService.setDefaultLang(lang);
  }

  setMetaTags() {
    this.meta.updateTag({ name: 'author', content: 'Katelline Curvelo' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({name: 'keywords', content: 'linkedin, perfil, impulsionar, impulsionamento, currículo, vagas, emprego, oportunidades, carreira, profissional, profissão, rede social, rede profissional, katelline curvelo' });
    this.meta.updateTag({name: 'description', content: 'Impulsione seu LinkedIn e aumente suas chances de ser visto por recrutadores e empresas. Aprenda a criar um perfil profissional atrativo e a se destacar no mercado de trabalho!' });
    this.meta.updateTag({ property: 'og:title', content: 'Consultoria LinkedIn - Katelline Curvelo' });
    this.meta.updateTag({ property: 'og:description', content: 'Impulsione seu LinkedIn e aumente suas chances de ser visto por recrutadores e empresas.' });
    this.meta.updateTag({ property: 'og:url', content: 'https://katellinecurvelo.com/consultoria-linkedin' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ rel: 'canonical', href: 'https://katellinecurvelo.com/consultoria-linkedin' });

    
    // Meta Open Graph
    this.meta.updateTag({ property: 'og:title', content: 'Impulsione seu LinkedIn' });
    this.meta.updateTag({ property: 'description', content: 'Impulsione seu LinkedIn e aumente suas chances de ser visto por recrutadores e empresas. Aprenda a criar um perfil profissional atrativo e a se destacar no mercado de trabalho!' });
    this.meta.updateTag({ property: 'og:description', content: 'Impulsione seu LinkedIn e aumente suas chances de ser visto por recrutadores e empresas. Aprenda a criar um perfil profissional atrativo e a se destacar no mercado de trabalho!' });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.katellinecurvelo.com/assets/images/linkedin/lampada-image.png' });
    this.meta.updateTag({ property: 'og:url', content: 'https://katellinecurvelo.com/consultoria-linkedin' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({property: 'keywords', content: 'linkedin, perfil, impulsionar, impulsionamento, currículo, vagas, emprego, oportunidades, carreira, profissional, profissão, rede social, rede profissional, katelline curvelo' });

  }

  updateFavicon(faviconUrl: string) {
    if (isPlatformBrowser(this.platformId)) {
      let link: HTMLLinkElement = document.querySelector("link[rel*='icon']") || document.createElement('link');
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
