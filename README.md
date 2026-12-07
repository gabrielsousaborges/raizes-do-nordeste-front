<h1 align="center">🌽 Raízes do Nordeste</h1>

<p align="center">
  Protótipo<br>
  Projeto Multidisciplinar · Trilha Front-End · Uninter
</p>

<p align="center">
  <a href="https://gabrielsousaborges.github.io/raizes-do-nordeste-front/"><img src="https://img.shields.io/badge/🔗_Abrir_o_site-1F5FBF?style=for-the-badge" alt="Abrir o site"></a>
  <a href="https://github.com/gabrielsousaborges/raizes-do-nordeste-front"><img src="https://img.shields.io/badge/Repositório-14213D?style=for-the-badge&logo=github" alt="Repositório"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

---

## 👤 Autor

**Gabriel de Sousa Borges**

## 📌 Sobre o projeto

Interface de pedidos para a rede de lanchonetes **Raízes do Nordeste**, pensada para três canais: **App**, **Web** e **Totem**. O foco é clareza de fluxo, coerência com as regras de negócio e transparência com os dados do usuário (LGPD).

Os dados são mockados e o pagamento é simulado, sem nenhuma cobrança real.

## ✨ O que o protótipo faz

| Recurso | Como funciona |
|---|---|
| Cardápio por unidade | Itens e disponibilidade mudam conforme a unidade escolhida |
| Sacola e cupom | Quantidades editáveis e cupom `RAIZES10` (10% de desconto) |
| Fidelidade | 1 ponto por R$ 1 e resgate de 100 pontos por R$ 5 |
| Cadastro com LGPD | Validação, aviso de uso dos dados e consentimento separado para marketing |
| Pagamento simulado | Pix ou cartão, com estados de espera, aprovação e recusa |
| Status do pedido | Pedido recebido, em preparo, pronto e retirado |
| Privacidade | Revogar marketing, baixar os dados em JSON e excluir a conta |
| Totem | Botões grandes, sem login e unidade fixa |

## 🚀 Como rodar

Não precisa instalar nada. Baixe o projeto e abra o arquivo `index.html` no navegador, ou acesse o link do site acima.

## 🧪 Como testar (2 minutos)

1. Escolha a unidade e adicione itens. Troque para Salvador e veja os itens mudarem.
2. Abra a sacola e use o cupom `RAIZES10`.
3. Crie uma conta (teste também sem marcar os termos).
4. Na tela de pagamento marque "Simular pagamento recusado", veja o erro, desmarque e pague.
5. Acompanhe o status e confirme a retirada.
6. Abra "Privacidade" para revogar o marketing, baixar os dados ou excluir a conta.
7. Troque o canal para Totem e repita o fluxo sem login.

## 🖼️ Wireframes

![Telas mobile](docs/wireframes/wireframes-mobile-T1-T4.png)

![Telas desktop e totem](docs/wireframes/wireframes-desktop-totem-T5-T6.png)

## 🗂️ Estrutura

```
raizes-do-nordeste-front/
├── index.html
├── README.md
├── css/
│   └── style.css
├── img/
│   └── (12 ilustrações .svg dos pratos)
├── js/
│   ├── dados.js
│   ├── estado.js
│   ├── calculos.js
│   ├── cardapio.js
│   ├── sacola.js
│   ├── telas.js
│   ├── pagamento.js
│   ├── cadastro.js
│   ├── privacidade.js
│   └── main.js
└── docs/
    └── wireframes/
```

## 🛠️ Tecnologias

HTML, CSS e JavaScript puros, com dados mockados em `js/dados.js`.