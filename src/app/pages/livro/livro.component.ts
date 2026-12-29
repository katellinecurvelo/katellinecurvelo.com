import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Title, Meta } from '@angular/platform-browser';
import emailjs from '@emailjs/browser';
import { LivroService } from '../../services/livro.service';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';


@Component({
  selector: 'app-livro',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NgxMaskDirective],
  templateUrl: './livro.component.html',
  styleUrl: './livro.component.css',
})
export class LivroComponent implements OnInit {
  public form!: FormGroup;
  public submitted = false;

   date = new Date();
   dataFormatada = `${this.date.toLocaleDateString('pt-BR')} ${this.date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })}`;

  constructor(@Inject(PLATFORM_ID) private platformId: any,private formBuilder: FormBuilder, private titleService: Title, private meta: Meta, private livroService: LivroService) {
    this.titleService.setTitle('Como tirar qualquer projeto do papel');
    this.setMetaTags();
    this.updateFavicon('/assets/images/livro-projeto/favicon.ico');
  }

  ngOnInit() {
    this.initForm();
    // this.loadFacebookPixel();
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

  get f() {
    return this.form.controls;
  }

  initForm() {
    this.form = this.formBuilder.group({
      nome: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', [Validators.required]],
      created: ['']
    });
  }

  async enviarFormulario() {
    this.form.patchValue({ created: this.dataFormatada });
    this.submitted = true;
    emailjs.init('Y238dI0Nor345keZM');
    if (this.form.invalid) {
      return;
    }
    window.open(
      'https://www.amazon.com.br/qualquer-projeto-garantir-execu%C3%A7%C3%A3o-Portuguese/dp/B0DXK5BC9N/ref=sr_1_1?crid=NY2UHHHVFPHU&dib=eyJ2IjoiMSJ9.wYO6xe0O8NLlOCAEgo1hs-KnEKuHzIpaJPktVvD-Fv7GjHj071QN20LucGBJIEps.-oOzo5zw6lBCFIaBZ4Y2xq1-NvnpZ-dM_UadUWlMSvs&dib_tag=se&keywords=como+tirar+qualquer+projeto+de+papel&qid=1740525796&sprefix=%2Caps%2C194&sr=8-1&ufe=app_do%3Aamzn1.fos.6d798eae-cadf-45de-946a-f477d47705b9',
      '_blank'
    );
    // Envio para o CRM
    this.livroService.enviarFormulario(this.form.value).subscribe();
    // Envio para o e-mail
     let response = await emailjs.send('service_rlixmaz', 'template_hsbto0n', {
       nome: this.form.value.nome,
       email: this.form.value.email,
       telefone: this.form.value.telefone,
     });
    this.form.reset();
    this.submitted = false;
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
