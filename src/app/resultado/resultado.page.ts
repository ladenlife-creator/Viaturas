import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resultado',
  templateUrl: './resultado.page.html',
  styleUrls: ['./resultado.page.scss'],
})
export class ResultadoPage implements OnInit {
  email: string = ''; // Variável para armazenar o e-mail
  precoCIF: number | null = null;
  anoFabricoSelecionado: number | null = null;

  // Dados que serão armazenados na página de resultados
  despesas = {
    cifMT: 0,
    direitosAduaneiros: 0,
    ice: 0,
    iva: 0,
    taxasAduaneiras: 0,
    taxasRadio: 0,
    mcnet: 0,
    kudumba: 0,
    agenteNavegacao: 0,
    inatter: 0,
    registroAutomovel: 0,
    chapaMatricula: 0,
    mctlParqueamento: 0,
    estimativaTotal: 0,
  };

  constructor(private router: Router) {}

  ngOnInit() {
    // Recuperando as despesas salvas no localStorage
    const despesasStorage = localStorage.getItem('despesas');
    if (despesasStorage) {
      this.despesas = JSON.parse(despesasStorage);
    } else {
      alert('Nenhuma informação encontrada. Retornando à página inicial.');
      this.router.navigate(['/home']);
    }
  }

  // Função para calcular a estimativa total
  atualizarDespesas() {
    this.despesas.estimativaTotal =
      this.despesas.cifMT +
      this.despesas.direitosAduaneiros +
      this.despesas.ice +
      this.despesas.iva +
      this.despesas.taxasAduaneiras +
      this.despesas.taxasRadio +
      this.despesas.mcnet +
      this.despesas.kudumba +
      this.despesas.agenteNavegacao +
      this.despesas.inatter +
      this.despesas.registroAutomovel +
      this.despesas.chapaMatricula +
      this.despesas.mctlParqueamento;
  }

  // Função para verificar o e-mail e salvar os dados associados
  Arquivar() {
    if (!this.email) {
      alert('Por favor, insira um e-mail.');
      return;
    }

    console.log('Procurando por:', this.email);
    const usuarioStorage = localStorage.getItem(this.email);

    if (usuarioStorage) {
      const usuario = JSON.parse(usuarioStorage);
      alert(`E-mail encontrado! Dados do usuário: ${usuario.nomeCompleto}, ${usuario.morada}, ${usuario.contacto}`);

      if (this.precoCIF === null || this.precoCIF <= 0) {
        alert('Por favor, insira um valor válido para o Preço CIF.');
        return;
      }

      if (this.anoFabricoSelecionado === null) {
        alert('Por favor, selecione o Ano de Fabrico.');
        return;
      }

      this.atualizarDespesas();

      // Atualizando os dados para incluir o resumo completo
      const dadosCompletos = {
        nomeCompleto: usuario.nomeCompleto,
        morada: usuario.morada,
        contacto: usuario.contacto,
        email: this.email,
        precoCIF: this.precoCIF,
        anoFabricoSelecionado: this.anoFabricoSelecionado,
        despesas: { ...this.despesas }, // Adiciona o resumo completo das despesas
      };

      // Salva no localStorage sob a chave do e-mail
      localStorage.setItem(this.email, JSON.stringify(dadosCompletos));

      // Exibe no console e alerta para conferência
      console.log('Dados completos salvos:', dadosCompletos);
      alert('Dados verificados e associados com sucesso!');
    } else {
      alert('E-mail não encontrado.');
    }
  }

  // Função para exibir todos os dados associados
  exibirResumo() {
    const dadosUsuario = localStorage.getItem(this.email);
    if (dadosUsuario) {
      const dados = JSON.parse(dadosUsuario);
      console.log('Resumo dos dados:', dados);
      alert(`Resumo completo: ${JSON.stringify(dados, null, 2)}`);
    } else {
      alert('Nenhum resumo encontrado para este e-mail.');
    }
  }

  // Redireciona para a página de cadastro
  cadastrar() {
    this.router.navigate(['/cadastro']);
  }
}
