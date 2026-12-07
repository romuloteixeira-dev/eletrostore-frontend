
<div align="center">

<picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/logo-white.svg">
    <source media="(prefers-color-scheme: light)" srcset="./public/brand/logo.svg">
    <img src="./public/brand/logo.svg" width="280" alt="Eletrostore">
</picture>

# Authentication Experience

**Da identidade visual ao desenvolvimento de uma experiência digital.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

![Version](https://img.shields.io/badge/Version-1.0.0-2563EB)
![Status](https://img.shields.io/badge/Status-Front--end-green)

</div>

---

## Sobre o projeto

A Eletrostore é um projeto de e-commerce de produtos eletrônicos, desenvolvido como parte da minha formação em Desenvolvimento Full Stack na Digital College.

Nesta primeira versão, o projeto concentra-se na experiência de acesso à conta do usuário, conectando identidade visual, design de interfaces e desenvolvimento Front-end.

A proposta é transformar os conhecimentos adquiridos durante a formação em uma aplicação com identidade própria, interfaces responsivas e código organizado.

---

## Objetivos

- Aplicar conhecimentos de React e JavaScript.
- Desenvolver interfaces modernas e responsivas.
- Construir uma identidade visual consistente.
- Implementar componentes reutilizáveis.
- Trabalhar com validação de formulários.
- Aplicar boas práticas de organização e versionamento.

---

## Funcionalidades

### Login

- Interface de acesso à conta.
- Validação dos campos.
- Visualização e ocultação da senha.
- Navegação para cadastro.
- Navegação para recuperação de senha.

### Cadastro

- Formulário de criação de conta.
- Validação de e-mail.
- Validação dos requisitos da senha.
- Indicador dinâmico de força da senha.
- Confirmação de senha.
- Feedback visual de sucesso e erro.

### Recuperação de senha

Fluxo demonstrativo composto por quatro etapas:

1. Identificação por e-mail.
2. Verificação do código.
3. Redefinição de senha.
4. Confirmação e retorno ao login.

Código de verificação demonstrativo: 123456.

---

## Branding e Design System

A identidade visual foi desenvolvida com foco em tecnologia,
modernidade, clareza e consistência.

| Cor | Hexadecimal |
|---|---|
| Primary Blue | #2563EB |
| Dark Navy | #0F172A |
| Accent Blue | #38BDF8 |
| Light Surface | #F8FAFC |
| White | #FFFFFF |

### Tipografia

Inter

### Elementos visuais

- Logotipo principal.
- Logotipo negativo.
- Símbolo institucional.
- Favicon.
- Variáveis CSS.
- Estilos globais.
- Componentes reutilizáveis.

---

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM
- React Icons
- Git
- GitHub

---

## Estrutura do projeto

```text
eletrostore-frontend/
├── public/
│   └── brand/
├── src/
│   ├── assets/
│   ├── Components/
│   │   ├── Header/
│   │   ├── LoginBody/
│   │   ├── RegisterBody/
│   │   ├── RecoveryBody/
│   │   └── PasswordStrength/
│   ├── Pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── RecoveryPage.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── package-lock.json
└── README.md
```

---

## Rotas da aplicação

| Rota | Descrição |
|---|---|
| /login | Acesso à conta |
| /cadastro | Criação de conta |
| /recuperar-senha | Recuperação de senha |

---

## Como executar o projeto

### Clonar o repositório

```bash
git clone https://github.com/romuloteixeira-dev/eletrostore-frontend.git
```

### Acessar o diretório

```bash
cd eletrostore-frontend
```

### Instalar as dependências

```bash
npm install
```

### Executar a aplicação

```bash
npm run dev
```

Acesse o endereço informado pelo Vite no terminal.

### Gerar a versão de produção

```bash
npm run build
```

---

## Qualidade e versionamento

- Testes manuais de navegação.
- Validação dos formulários.
- Testes de responsividade.
- Build de produção concluído.
- Auditoria de dependências com zero vulnerabilidades detectadas em 07/12/2026.
- Organização das branches main e develop.
- Integração de alterações através de Pull Request.

---

## Roadmap

### V1.0 — Authentication Experience

- [x] Identidade visual
- [x] Design System
- [x] Login
- [x] Cadastro
- [x] Recuperação de senha
- [x] Componentização

### V2.0 — Store Experience

- [ ] Homepage
- [ ] Header e Footer
- [ ] Catálogo de produtos
- [ ] Pesquisa e filtros
- [ ] Detalhes do produto

### V3.0 — Shopping Experience

- [ ] Carrinho de compras
- [ ] Checkout
- [ ] Área do cliente

### V4.0 — Full Stack Experience

- [ ] Banco de dados
- [ ] Back-end
- [ ] API REST
- [ ] Autenticação real
- [ ] Integração Full Stack

---

## Considerações

Esta versão é um protótipo funcional exclusivamente Front-end.

Os fluxos de login, cadastro e recuperação de senha são
demonstrativos, sem autenticação real, armazenamento de
credenciais ou integração com servidor.

O projeto possui origem nas atividades acadêmicas da Digital College,
com personalizações e evoluções voltadas ao aprendizado e à
construção de portfólio profissional.

---

## Autor

**Rômulo Teixeira**

Desenvolvedor Full Stack em formação |
Marketing, Branding e Direção Criativa.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/romuloteixeira-dev)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/romuloteixeira/)

---

<div align="center">

Desenvolvido por Rômulo Teixeira — 2026.

**Criatividade, estratégia e tecnologia.**

</div>
