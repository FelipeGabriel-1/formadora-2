import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-page-a',
  templateUrl: './page-a.page.html',
  styleUrls: ['./page-a.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class PageAPage {
  cep: string = '';
  endereco: any = null;
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  buscarCep() {
    if (!this.cep) {
      this.errorMessage = 'Digite um CEP válido';
      this.endereco = null;
      return;
    }

    this.http.get(`https://viacep.com.br/ws/${this.cep}/json/`)
      .subscribe(
        (res: any) => {
          if (res.erro) {
            this.errorMessage = 'CEP não encontrado';
            this.endereco = null;
          } else {
            this.endereco = res;
            this.errorMessage = '';
          }
        },
        () => {
          this.errorMessage = 'Erro ao consultar o CEP';
          this.endereco = null;
        }
      );
  }
}
