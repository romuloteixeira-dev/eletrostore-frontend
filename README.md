
<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/logo-white.svg">
    <img src="./public/brand/logo.svg" width="300" alt="Eletrostore">
  </picture>

  # Authentication Experience

  **Da identidade visual ao desenvolvimento de uma experiência digital.**

  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
  ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

  ![Version](https://img.shields.io/badge/Version-1.0.0-2563EB)
  ![Status](https://img.shields.io/badge/Status-Front--end-success)

</div>

---

## Sobre o projeto

A Eletrostore é um projeto de e-commerce de produtos
eletrônicos, desenvolvido como parte da minha formação
em Desenvolvimento Full Stack na Digital College.

Nesta primeira versão, o projeto concentra-se na experiência
de acesso à conta do usuário, conectando branding,
design de interfaces, experiência do usuário e
desenvolvimento Front-end.

A proposta é transformar os conhecimentos adquiridos
durante a formação em uma aplicação com identidade
própria, interfaces responsivas e código organizado.

---

## Identidade visual

O projeto possui uma identidade visual própria, desenvolvida
para transmitir tecnologia, inovação e confiança.

- Desenvolvimento de logotipo e símbolo.
- Paleta de cores institucional.
- Sistema tipográfico.
- Design System.
- Variáveis CSS reutilizáveis.
- Interfaces responsivas.
- Padronização visual dos componentes.

### Conceito da marca

> O futuro é digital.
> Conecte-se ao futuro.

---

## Funcionalidades

### Login

- Validação de campos.
- Visualização e ocultação de senha.
- Acesso demonstrativo pelo e-mail cadastrado.
- Redirecionamento para a área do cliente.
- Interfaces para futuras integrações com Google e LinkedIn.

### Cadastro

- Cadastro demonstrativo de usuários.
- Validação de nome e e-mail.
- Confirmação de senha.
- Indicador dinâmico de força da senha.
- Validação dos requisitos de senha.
- Feedback visual em tempo real.

### Recuperação de senha

- Fluxo demonstrativo em quatro etapas.
- Validação de campos.
- Criação de nova senha simulada.
- Reutilização do componente PasswordStrength.

### Minha Conta

- Saudação personalizada.
- Exibição dinâmica do nome e e-mail.
- Avatar com iniciais do usuário.
- Indicador de sessão demonstrativa.
- Redirecionamento quando não existe sessão.
- Logout.
- Interface para futuras funcionalidades de e-commerce.

---

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| React | Desenvolvimento de interfaces |
| JavaScript | Lógica da aplicação |
| JSX | Estrutura dos componentes |
| CSS3 | Estilização e responsividade |
| Vite | Ambiente de desenvolvimento |
| React Router DOM | Gerenciamento de rotas |
| Context API | Compartilhamento de estados |
| React Icons | Biblioteca de ícones |
| ESLint | Análise estática do código |
| Git | Controle de versões |
| GitHub | Gerenciamento do repositório |

---

## Arquitetura do projeto

```text
src/
├── assets/
├── Components/
│   ├── AccountBody/
│   ├── Header/
│   ├── LoginBody/
│   ├── PasswordStrength/
│   ├── RecoveryBody/
│   └── RegisterBody/
├── contexts/
│   ├── AuthContext.jsx
│   ├── AuthProvider.jsx
│   └── useAuth.js
├── Pages/
│   ├── AccountPage.jsx
│   ├── LoginPage.jsx
│   ├── RecoveryPage.jsx
│   └── RegisterPage.jsx
├── styles/
│   ├── global.css
│   └── variables.css
├── App.jsx
└── main.jsx
```

---

## Rotas da aplicação

| Rota | Descrição |
| --- | --- |
| / | Redirecionamento para login |
| /login | Acesso à conta |
| /cadastro | Cadastro de usuário |
| /recuperar-senha | Recuperação de senha |
| /minha-conta | Área do cliente |

---

## Executando o projeto

Clone o repositório:

```bash
git clone https://github.com/romuloteixeira-dev/eletrostore-frontend.git
```

Acesse a pasta:

```bash
cd eletrostore-frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

Acesse o endereço informado pelo terminal.

---

## Qualidade do código

O projeto utiliza ferramentas de validação e compilação
para auxiliar na manutenção e organização do código.

```bash
npm run lint
npm run build
npm audit
```

---

## Aviso importante

Esta versão contempla exclusivamente o Front-end.

O cadastro, o login, a recuperação de senha e o gerenciamento
de sessão são demonstrativos.

Os dados são mantidos temporariamente na memória do React
e descartados quando a aplicação é recarregada.

Não existe autenticação real, armazenamento de senhas,
envio de e-mails ou integração com banco de dados.

---

## Roadmap

### V1.0 — Authentication Experience

- [x] Identidade visual
- [x] Design System
- [x] Login
- [x] Cadastro
- [x] Recuperação de senha
- [x] Indicador de força da senha
- [x] Context API
- [x] Sessão demonstrativa
- [x] Área do cliente
- [x] Logout

### Próximas versões

- [ ] Página inicial do e-commerce
- [ ] Catálogo de produtos
- [ ] Página de detalhes do produto
- [ ] Carrinho de compras
- [ ] Desenvolvimento Back-end
- [ ] Integração com MariaDB
- [ ] Autenticação real
- [ ] Login com Google
- [ ] Login com LinkedIn
- [ ] Gerenciamento de pedidos

---

## Autor

**Rômulo Teixeira**

Estudante de Desenvolvimento Full Stack.

Projeto desenvolvido com o propósito de integrar
design, tecnologia e experiência do usuário.

---

<div align="center">

  **Eletrostore — O futuro é digital.**

  Desenvolvido por Rômulo Teixeira · 2026

</div>
