# 📚 Pseudo-PI — ExtraCurricular

Sistema web desenvolvido como parte de um Projeto Integrador (PI), com o objetivo de praticar o desenvolvimento de aplicações web utilizando Node.js, Express, EJS e MongoDB.

O projeto ExtraCurricular possui funcionalidades de gerenciamento de usuários, autenticação de login e interface de pesquisa.

---

## 🚀 Tecnologias utilizadas

- **Node.js** — Ambiente de execução JavaScript.
- **Express.js** — Framework para criação do servidor e gerenciamento de rotas.
- **EJS** — Template engine para renderização de páginas dinâmicas.
- **MongoDB** — Banco de dados NoSQL para armazenamento das informações.
- **HTML5** — Estruturação das páginas.
- **CSS3** — Estilização e organização visual da interface.
- **Dotenv** — Gerenciamento de variáveis de ambiente.

---

## ⚙️ Funcionalidades

- [x] Cadastro de usuários.
- [x] Listagem de usuários cadastrados.
- [x] Edição de informações dos usuários.
- [x] Exclusão de registros.
- [x] Tela de login.
- [x] Validação de usuário e senha.
- [x] Integração com MongoDB.
- [x] Interface de pesquisa.

---

## 📁 Estrutura do projeto

```text
Pseudo-PI/
│
├── public/             # Arquivos estáticos (CSS, imagens e outros)
│
├── views/              # Páginas e templates EJS
│   ├── index.ejs
│   ├── login.ejs
│   ├── show.ejs
│   ├── edit.ejs
│   └── search.ejs
│
├── server.js           # Servidor e rotas da aplicação
├── package.json        # Dependências do projeto
├── package-lock.json   # Controle das versões instaladas
├── .env                # Variáveis de ambiente
└── .gitignore          # Arquivos ignorados pelo Git
```

---

## 💻 Como executar o projeto

### 1. Pré-requisitos

Antes de começar, você precisará ter instalado:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)

### 2. Clone o repositório

```bash
git clone https://github.com/Gabriel-Dias-Alves/Pseudo-PI.git
```

### 3. Acesse a pasta

```bash
cd Pseudo-PI
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Configure o banco de dados

Crie um arquivo `.env` na raiz do projeto e configure a variável de conexão:

```env
DATABASE_URL=sua_string_de_conexao_mongodb
```

Substitua o valor pela string de conexão do seu MongoDB.

### 6. Inicie o servidor

```bash
node server.js
```

O servidor será iniciado na porta **3000**.

Acesse pelo navegador:

```text
http://localhost:3000/index
```

---

## 🗄️ Banco de dados

O projeto utiliza o MongoDB para armazenar os dados dos usuários.

**Banco de dados:** `Extracurricular`

**Collection:** `usuarios`

Os registros possuem informações como:

- Nome completo;
- E-mail;
- CPF;
- Senha.

---

## 🎯 Objetivo acadêmico

Este projeto tem como finalidade aplicar conhecimentos adquiridos durante o curso de Desenvolvimento de Sistemas, explorando conceitos de:

- Desenvolvimento Back-end;
- Integração com banco de dados;
- Criação e gerenciamento de rotas;
- Operações CRUD (Create, Read, Update e Delete);
- Renderização dinâmica de páginas;
- Desenvolvimento de aplicações web.

## 🌐 Acesse o projeto online

O ExtraCurricular está hospedado na plataforma **Render**, permitindo o acesso diretamente pelo navegador, sem necessidade de instalação ou configuração local.

<https://extracurricular-dos3.onrender.com/login>

**Status:** Aplicação publicada e disponível online.

**Plataforma de hospedagem:** [Render](https://render.com/)

**Acesso:** [Acessar ExtraCurricular](https://extracurricular-dos3.onrender.com/login)
---

## 👨‍💻 Desenvolvedor

**Gabriel Dias Alves**,
**Pedro Paulo Matsui**

Projeto desenvolvido para fins educacionais como parte de um Projeto Integrador (PI).

---

⭐ Se este projeto despertou seu interesse, fique à vontade para explorar o código e acompanhar sua evolução!
