import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
})
export class CadastroPage {

  nomeCompleto: string = '';
  morada: string = '';
  contacto: string = '';
  email: string = '';

  constructor(private router: Router) {}

  // Função para salvar os dados no localStorage
  cadastrar() {
    // Verifica se todos os campos estão preenchidos
    if (!this.email || !this.nomeCompleto || !this.morada || !this.contacto) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    // Verifica se o e-mail já está registrado no localStorage
    const usuarioExistente = localStorage.getItem(this.email);
    if (usuarioExistente) {
      alert('Este e-mail já está cadastrado.');
      return; // Se já existir, não faz o cadastro
    }

    // Caso o e-mail não exista, salva os dados no localStorage
    const usuario = {
      nomeCompleto: this.nomeCompleto,
      morada: this.morada,
      contacto: this.contacto,
      email: this.email,
    };

    localStorage.setItem(this.email, JSON.stringify(usuario));

    alert('Cadastro realizado com sucesso!');
    this.router.navigate(['/home']);
  }
}
