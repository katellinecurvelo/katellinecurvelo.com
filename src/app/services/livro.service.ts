import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LivroService {

  private URLWebHook= 'https://api.sheetmonkey.io/form/eQ3bCxqAuQRam2k5j4Jo9R'
  constructor(private http: HttpClient) { }

  public enviarFormulario(form: any) {
    return this.http.post(this.URLWebHook, form, { responseType: 'text' });
  }
}
