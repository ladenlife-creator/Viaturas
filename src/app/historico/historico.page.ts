import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-historico',
  templateUrl: './historico.page.html',
  styleUrls: ['./historico.page.scss'],
})
export class HistoricoPage implements OnInit {
  email: string = '';
  historico: any = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Recuperar o e-mail do parâmetro da rota
    this.email = this.route.snapshot.paramMap.get('email') || '';

    if (this.email) {
      const dadosUsuario = localStorage.getItem(this.email);
      if (dadosUsuario) {
        this.historico = JSON.parse(dadosUsuario);
      } else {
        alert('Nenhum histórico encontrado para este e-mail.');
      }
    } else {
      alert('E-mail inválido.');
    }
  }
}
