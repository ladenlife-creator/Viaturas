import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {
  provenienciaSelecionada: string = 'outra';
  tipoViaturaSelecionado: string = 'turismo';
  cilindradaSelecionada: string = '';
  moedaSelecionada: string = 'USD';
  anoFabricoSelecionado: number | null = null;
  precoCIF: number | null = null;

  taxasCambio: Record<string, number> = {
    USD: 64.8,
    EUR: 71.83,
    ZAR: 3.66,
  };

  anosFabrico: number[] = this.generateAnosFabrico();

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

  generateAnosFabrico(): number[] {
    const currentYear = new Date().getFullYear();
    const startYear = 2004;
    const anos = [];
    for (let year = currentYear; year >= startYear; year--) {
      anos.push(year);
    }
    return anos;
  }

  atualizarDespesas() {
    if (
      this.precoCIF !== null &&
      this.precoCIF > 0 &&
      this.anoFabricoSelecionado !== null &&
      this.moedaSelecionada in this.taxasCambio
    ) {
      const taxaCambio = this.taxasCambio[this.moedaSelecionada];
      const precoMT = this.precoCIF * taxaCambio;

      this.despesas.cifMT = precoMT;
      this.despesas.direitosAduaneiros = precoMT * 0.25;
      this.despesas.ice = precoMT * 0.05;
      this.despesas.iva = (precoMT + this.despesas.direitosAduaneiros + this.despesas.ice) * 0.17;
      this.despesas.taxasAduaneiras = 5000;
      this.despesas.taxasRadio = 150;
      this.despesas.mcnet = 1000;
      this.despesas.kudumba = 500;
      this.despesas.agenteNavegacao = 2500;
      this.despesas.inatter = 1500;
      this.despesas.registroAutomovel = 3000;
      this.despesas.chapaMatricula = 1000;
      this.despesas.mctlParqueamento = 750;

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

      localStorage.setItem('despesas', JSON.stringify(this.despesas));
    } else {
      // Zera todas as despesas caso CIF ou Ano sejam inválidos
      this.zerarDespesas();
    }
  }

  zerarDespesas() {
    this.despesas = {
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
    localStorage.setItem('despesas', JSON.stringify(this.despesas));
  }

  mostrarResultados() {
    if (this.precoCIF === null || this.precoCIF <= 0 || this.anoFabricoSelecionado === null) {
      alert('Preço CIF ou Ano de Fabrico não fornecidos. Todas as despesas serão zeradas.');
      this.zerarDespesas();
    } else {
      this.atualizarDespesas();
    }
    this.router.navigate(['/resultado']);
  }
}
